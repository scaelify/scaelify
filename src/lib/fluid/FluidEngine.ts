import * as glsl from "./shaders";

/* ------------------------------------------------------------------ */
/*  Dependency-free WebGL2 fluid solver used by <FluidBackground />.   */
/*  Knows nothing about React or the DOM beyond the canvas it draws to.*/
/* ------------------------------------------------------------------ */

type RGB = [number, number, number];
type Program = { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null> };
type Target = { texture: WebGLTexture; buffer: WebGLFramebuffer };
type Swap = { read: Target; write: Target };
type Format = { internal: number; format: number };

export type FluidQuality = {
  /** CSS pixels covered by one simulation cell. Bigger = cheaper. */
  cell: number;
  /** Pressure iterations per frame. */
  iterations: number;
  /** Canvas resolution relative to CSS pixels. The output is soft, so < 1 is fine. */
  scale: number;
};

export type FluidPalette = { deep: RGB; amber: RGB; hot: RGB; maxAlpha: number };

export type Stir = {
  from: [number, number];
  to: [number, number];
  force?: [number, number];
  swirl?: number;
  radius: number;
};

/** Fraction of motion lost per second (exponential). */
const DECAY = 1;

export class FluidEngine {
  private gl: WebGL2RenderingContext;
  private programs: Record<"stir" | "advect" | "divergence" | "pressure" | "project" | "paint", Program>;
  private quad: WebGLVertexArrayObject;
  private rg!: Format;
  private r!: Format;
  private velocity!: Swap;
  private pressureField!: Swap;
  private divergenceField!: Target;
  private targets: Target[] = [];
  private simWidth = 0;
  private simHeight = 0;
  private width = 1;
  private height = 1;
  private frame = 0;

  /** Rough measure of how much motion is left; lets the caller stop rendering. */
  energy = 0;

  static create(canvas: HTMLCanvasElement, palette: FluidPalette, quality: FluidQuality): FluidEngine | null {
    const gl = canvas.getContext("webgl2", {
      alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power",
    });
    if (!gl) return null;
    try {
      return new FluidEngine(canvas, gl, palette, quality);
    } catch {
      return null;
    }
  }

  private constructor(
    private canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext,
    private palette: FluidPalette,
    private quality: FluidQuality,
  ) {
    this.gl = gl;
    if (!gl.getExtension("EXT_color_buffer_float")) gl.getExtension("EXT_color_buffer_half_float");

    const rg = this.pickFormat([[gl.RG16F, gl.RG], [gl.RGBA16F, gl.RGBA]]);
    const r = this.pickFormat([[gl.R16F, gl.RED], [gl.RGBA16F, gl.RGBA]]);
    if (!rg || !r) throw new Error("No renderable float format");
    this.rg = rg;
    this.r = r;

    this.programs = {
      stir: this.compile(glsl.stir),
      advect: this.compile(glsl.advect),
      divergence: this.compile(glsl.divergence),
      pressure: this.compile(glsl.pressure),
      project: this.compile(glsl.project),
      paint: this.compile(glsl.paint),
    };

    this.quad = gl.createVertexArray()!;
    gl.bindVertexArray(this.quad);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.BLEND);
  }

  get aspect() { return this.width / this.height; }

  setQuality(quality: FluidQuality) {
    this.quality = quality;
    this.resize(this.width, this.height, true);
  }

  resize(width: number, height: number, force = false) {
    const { cell, scale } = this.quality;
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.canvas.width = Math.max(1, Math.round(this.width * scale));
    this.canvas.height = Math.max(1, Math.round(this.height * scale));

    const simWidth = Math.max(16, Math.min(256, Math.round(this.width / cell)));
    const simHeight = Math.max(16, Math.min(256, Math.round(this.height / cell)));
    // Small height changes (mobile browser bars) keep the current field alive.
    const similar = simWidth === this.simWidth && Math.abs(simHeight - this.simHeight) / simHeight < 0.2;
    if (similar && !force) return;

    this.simWidth = simWidth;
    this.simHeight = simHeight;
    this.releaseTargets();
    this.velocity = { read: this.createTarget(this.rg), write: this.createTarget(this.rg) };
    this.pressureField = { read: this.createTarget(this.r), write: this.createTarget(this.r) };
    this.divergenceField = this.createTarget(this.r);
    this.energy = 0;
  }

  stir({ from, to, force = [0, 0], swirl = 0, radius }: Stir) {
    const { gl } = this;
    const { uniforms } = this.use("stir");
    this.bind(uniforms.uVelocity, this.velocity.read, 0);
    gl.uniform2f(uniforms.uAspect, this.aspect, 1);
    gl.uniform2f(uniforms.uFrom, from[0], from[1]);
    gl.uniform2f(uniforms.uTo, to[0], to[1]);
    gl.uniform2f(uniforms.uForce, force[0], force[1]);
    gl.uniform1f(uniforms.uSwirl, swirl);
    gl.uniform1f(uniforms.uRadius, radius);
    this.draw(this.velocity.write);
    this.swap(this.velocity);
    this.energy = Math.min(1, this.energy + Math.hypot(force[0], force[1]) + Math.abs(swirl));
  }

  step(dt: number) {
    const { gl } = this;
    const decay = Math.exp(-DECAY * dt);
    this.energy *= decay;

    let u = this.use("advect").uniforms;
    this.bind(u.uVelocity, this.velocity.read, 0);
    gl.uniform2f(u.uAspect, this.aspect, 1);
    gl.uniform1f(u.uDt, dt);
    gl.uniform1f(u.uDecay, decay);
    this.draw(this.velocity.write);
    this.swap(this.velocity);

    u = this.use("divergence").uniforms;
    this.bind(u.uVelocity, this.velocity.read, 0);
    this.texel(u.uTexel);
    this.draw(this.divergenceField);

    u = this.use("pressure").uniforms;
    this.texel(u.uTexel);
    this.bind(u.uDivergence, this.divergenceField, 1);
    for (let i = 0; i < this.quality.iterations; i++) {
      this.bind(u.uPressure, this.pressureField.read, 0);
      this.draw(this.pressureField.write);
      this.swap(this.pressureField);
    }

    u = this.use("project").uniforms;
    this.bind(u.uVelocity, this.velocity.read, 0);
    this.bind(u.uPressure, this.pressureField.read, 1);
    this.texel(u.uTexel);
    this.draw(this.velocity.write);
    this.swap(this.velocity);
  }

  render() {
    const { gl, palette } = this;
    const { uniforms } = this.use("paint");
    this.bind(uniforms.uVelocity, this.velocity.read, 0);
    this.texel(uniforms.uTexel);
    gl.uniform3fv(uniforms.uDeep, palette.deep);
    gl.uniform3fv(uniforms.uAmber, palette.amber);
    gl.uniform3fv(uniforms.uHot, palette.hot);
    gl.uniform1f(uniforms.uMaxAlpha, palette.maxAlpha);
    gl.uniform1f(uniforms.uSeed, (this.frame = (this.frame + 1) % 64) * 7.13);
    this.draw(null);
  }

  /** Empties the canvas and the field, e.g. before going idle. */
  clear() {
    const { gl } = this;
    gl.clearColor(0, 0, 0, 0);
    for (const target of this.targets) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.buffer);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.energy = 0;
  }

  dispose() {
    this.releaseTargets();
    Object.values(this.programs).forEach(({ program }) => this.gl.deleteProgram(program));
    this.gl.deleteVertexArray(this.quad);
  }

  /* ---------------------------------------------------------------- */

  private use(name: keyof FluidEngine["programs"]) {
    const entry = this.programs[name];
    this.gl.useProgram(entry.program);
    return entry;
  }

  private bind(location: WebGLUniformLocation | null, target: Target, unit: number) {
    const { gl } = this;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    gl.uniform1i(location, unit);
  }

  private texel(location: WebGLUniformLocation | null) {
    this.gl.uniform2f(location, 1 / this.simWidth, 1 / this.simHeight);
  }

  private draw(target: Target | null) {
    const { gl } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.buffer : null);
    if (target) gl.viewport(0, 0, this.simWidth, this.simHeight);
    else gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.bindVertexArray(this.quad);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private swap(pair: Swap) {
    const { read } = pair;
    pair.read = pair.write;
    pair.write = read;
  }

  private createTarget({ internal, format }: Format): Target {
    const { gl } = this;
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, this.simWidth, this.simHeight, 0, format, gl.HALF_FLOAT, null);
    const buffer = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const target = { texture, buffer };
    this.targets.push(target);
    return target;
  }

  private releaseTargets() {
    for (const { texture, buffer } of this.targets) {
      this.gl.deleteTexture(texture);
      this.gl.deleteFramebuffer(buffer);
    }
    this.targets = [];
  }

  private pickFormat(options: [number, number][]): Format | null {
    const { gl } = this;
    for (const [internal, format] of options) {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, internal, 4, 4, 0, format, gl.HALF_FLOAT, null);
      const buffer = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.deleteFramebuffer(buffer);
      gl.deleteTexture(texture);
      if (ok) return { internal, format };
    }
    return null;
  }

  private compile(fragment: string): Program {
    const { gl } = this;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, glsl.vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
        throw new Error(gl.getShaderInfoLog(shader) || "Shader compile failed");
      }
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.bindAttribLocation(program, 0, "position");
    gl.linkProgram(program);
    const uniforms: Program["uniforms"] = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < count; i++) {
      const { name } = gl.getActiveUniform(program, i)!;
      uniforms[name] = gl.getUniformLocation(program, name);
    }
    return { program, uniforms };
  }
}

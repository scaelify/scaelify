/* ------------------------------------------------------------------ */
/*  GLSL for the SCAELIFY fluid background.                            */
/*  A small "stable fluids" solver: stir → advect → project → paint.   */
/*  Velocities are stored in viewport-heights per second.              */
/* ------------------------------------------------------------------ */

export const vertex = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
  uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const head = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 outColor;
`;

/** Adds force along the path the pointer travelled since the last frame. */
export const stir = `${head}
uniform sampler2D uVelocity;
uniform vec2 uAspect;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform vec2 uForce;
uniform float uSwirl;
uniform float uRadius;
void main() {
  vec2 p = uv * uAspect;
  vec2 a = uFrom * uAspect;
  vec2 path = uTo * uAspect - a;
  float along = clamp(dot(p - a, path) / max(dot(path, path), 1e-6), 0.0, 1.0);
  vec2 d = p - (a + path * along);
  float falloff = exp(-dot(d, d) / (uRadius * uRadius));
  vec2 v = texture(uVelocity, uv).xy;
  v += uForce * falloff;
  v += uSwirl * vec2(-d.y, d.x) / uRadius * falloff;
  v *= min(1.0, 2.0 / max(length(v), 1e-4));
  outColor = vec4(v, 0.0, 1.0);
}`;

/** Moves the velocity field along itself, with one error-correction pass so
    the ribbons stay sharp instead of smearing out. */
export const advect = `${head}
uniform sampler2D uVelocity;
uniform vec2 uAspect;
uniform float uDt;
uniform float uDecay;
vec2 vel(vec2 p) { return texture(uVelocity, p).xy; }
void main() {
  vec2 scale = uDt / uAspect;
  vec2 past = uv - vel(uv) * scale;
  vec2 back = past + vel(past) * scale;
  vec2 fixedUv = uv - (back - uv) * 0.5;
  outColor = vec4(vel(fixedUv - vel(fixedUv) * scale) * uDecay, 0.0, 1.0);
}`;

export const divergence = `${head}
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {
  float l = texture(uVelocity, uv - vec2(uTexel.x, 0.0)).x;
  float r = texture(uVelocity, uv + vec2(uTexel.x, 0.0)).x;
  float b = texture(uVelocity, uv - vec2(0.0, uTexel.y)).y;
  float t = texture(uVelocity, uv + vec2(0.0, uTexel.y)).y;
  outColor = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`;

export const pressure = `${head}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexel;
void main() {
  float l = texture(uPressure, uv - vec2(uTexel.x, 0.0)).x;
  float r = texture(uPressure, uv + vec2(uTexel.x, 0.0)).x;
  float b = texture(uPressure, uv - vec2(0.0, uTexel.y)).x;
  float t = texture(uPressure, uv + vec2(0.0, uTexel.y)).x;
  outColor = vec4(0.25 * (l + r + b + t - texture(uDivergence, uv).x), 0.0, 0.0, 1.0);
}`;

export const project = `${head}
uniform sampler2D uVelocity;
uniform sampler2D uPressure;
uniform vec2 uTexel;
void main() {
  float l = texture(uPressure, uv - vec2(uTexel.x, 0.0)).x;
  float r = texture(uPressure, uv + vec2(uTexel.x, 0.0)).x;
  float b = texture(uPressure, uv - vec2(0.0, uTexel.y)).x;
  float t = texture(uPressure, uv + vec2(0.0, uTexel.y)).x;
  outColor = vec4(texture(uVelocity, uv).xy - 0.5 * vec2(r - l, t - b), 0.0, 1.0);
}`;

/** Paints speed as amber light. Output alpha is capped so text laid over the
    canvas keeps its contrast; still areas are fully transparent. */
export const paint = `${head}
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform vec3 uDeep;
uniform vec3 uAmber;
uniform vec3 uHot;
uniform float uMaxAlpha;
uniform float uSeed;

/* four-tap B-spline: hides the coarse simulation grid */
vec2 smoothVelocity(vec2 p) {
  vec2 st = p / uTexel - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) * uTexel;
  vec2 h1 = (i + 1.5 + w3 / g1) * uTexel;
  return (texture(uVelocity, h0).xy * g0.x + texture(uVelocity, vec2(h1.x, h0.y)).xy * g1.x) * g0.y
       + (texture(uVelocity, vec2(h0.x, h1.y)).xy * g0.x + texture(uVelocity, h1).xy * g1.x) * g1.y;
}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  float speed = length(smoothVelocity(uv));
  float s = 1.0 - exp(-speed * 2.6);
  s = smoothstep(0.26, 0.97, s);
  vec3 color = mix(uDeep, uAmber, smoothstep(0.05, 0.62, s));
  color = mix(color, uHot, smoothstep(0.8, 1.0, s) * 0.45);
  float alpha = s * uMaxAlpha;
  float grain = (hash(gl_FragCoord.xy + uSeed) - 0.5) / 128.0;
  alpha = clamp(alpha + grain * smoothstep(0.0, 0.04, s), 0.0, 1.0);
  outColor = vec4(color * alpha, alpha);
}`;

"use client";

import { useEffect, useRef, useState } from "react";
import type { FluidEngine as Engine, FluidPalette, FluidQuality } from "@/lib/fluid/FluidEngine";
import { prefersReducedMotion } from "@/lib/scroll";
const PALETTE: FluidPalette = {
  deep: [0.92, 0.27, 0.04],
  amber: [0.97, 0.47, 0.11],
  hot: [1, 0.66, 0.3],
  maxAlpha: 0.46,
};

const QUALITY: FluidQuality[] = [
  { cell: 8, iterations: 18, scale: 0.5 },
  { cell: 11, iterations: 12, scale: 0.4 },
  { cell: 15, iterations: 8, scale: 0.3 },
];

const SPREAD_SCALE = Math.sqrt(20);
const POINTER_FORCE = 3.6;
const POINTER_RADIUS = 0.036 * SPREAD_SCALE;
/** Longest force a single frame may add, in viewport heights per second. */
const MAX_FORCE = 0.26;
const DRIFT_DELAY = 1800;
const DRIFT_LIMIT = 45000;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function FluidBackground() {
  const host = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    if (prefersReducedMotion()) { setStill(true); return; }

    let disposed = false;
    let cleanup = () => {};

    import("@/lib/fluid/FluidEngine").then(({ FluidEngine }) => {
      if (disposed) return;
      const canvas = document.createElement("canvas");
      let tier = window.matchMedia("(pointer: coarse)").matches ? 1 : 0;
      const engine = FluidEngine.create(canvas, PALETTE, QUALITY[tier]);
      if (!engine) { setStill(true); return; }
      container.appendChild(canvas);
      cleanup = run(canvas, engine, {
        slower: () => (tier < QUALITY.length - 1 ? QUALITY[++tier] : null),
        fail: () => { canvas.remove(); setStill(true); },
      });
    });

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={host} aria-hidden="true" className={`fluid${still ? " fluid--still" : ""}`} />;
}

function run(canvas: HTMLCanvasElement, engine: Engine, on: { slower: () => FluidQuality | null; fail: () => void }) {
  let width = 1;
  let height = 1;
  let raf = 0;
  let last = 0;
  let lastInput = performance.now();
  let samples = 0;
  let sampleTime = 0;
  let scrollY = window.scrollY;
  let scrollDelta = 0;
  let hovered: Element | null = null;
  let spin = 1;
  let lost = false;

  // Pointer position in canvas space (0–1, y up). "head" eases toward "aim".
  const aim = { x: 0.5, y: 0.5 };
  const head = { x: 0.5, y: 0.5 };
  let placed = false;
  const drift = { x: 0.7, y: 0.5, phase: Math.random() * 100 };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    engine.resize(width, height);
  };

  const wake = () => {
    lastInput = performance.now();
    if (!raf && !lost && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
  };

  const point = (x: number, y: number) => {
    aim.x = x / width;
    aim.y = 1 - y / height;
    if (!placed) { head.x = aim.x; head.y = aim.y; placed = true; }
    wake();
  };

  function frame(time: number) {
    raf = requestAnimationFrame(frame);
    const elapsed = last ? time - last : 16.7;
    last = time;
    const dt = Math.min(elapsed, 33) / 1000;

    // Step down a quality tier if this device can't keep up.
    if (elapsed < 250) { samples += 1; sampleTime += elapsed; }
    if (samples === 90) {
      const average = sampleTime / samples;
      samples = 0; sampleTime = 0;
      if (average > 26) {
        const next = on.slower();
        if (next) engine.setQuality(next);
      }
    }

    // 1. Pointer: push the fluid along the eased path.
    const ease = 1 - Math.pow(0.0005, dt * 0.8);
    const nx = head.x + (aim.x - head.x) * ease;
    const ny = head.y + (aim.y - head.y) * ease;
    const dx = (nx - head.x) * engine.aspect;
    const dy = ny - head.y;
    const travelled = Math.hypot(dx, dy);
    if (travelled > 0.0004) {
      const push = Math.min(travelled * POINTER_FORCE, MAX_FORCE) / travelled;
      engine.stir({ from: [head.x, head.y], to: [nx, ny], force: [dx * push, dy * push], radius: POINTER_RADIUS });
    }
    head.x = nx;
    head.y = ny;

    // 2. Scroll: drag the fluid with the page.
    if (Math.abs(scrollDelta) > 0.5) {
      const pull = clamp((scrollDelta / height) * 0.65, -0.05, 0.05);
      const reach = 0.06 / engine.aspect;
      engine.stir({ from: [drift.x - reach, drift.y], to: [drift.x + reach, drift.y], force: [pull * 0.3, pull * 0.5], radius: 0.045 * SPREAD_SCALE });
      scrollDelta *= 0.6;
    }

    // 3. Idle drift: a slow wandering current so the page never feels switched off.
    const idle = time - lastInput;
    const drifting = idle > DRIFT_DELAY && idle < DRIFT_LIMIT;
    if (drifting) {
      const strength = clamp((idle - DRIFT_DELAY) / 2500, 0, 1) * clamp((DRIFT_LIMIT - idle) / 4000, 0, 1);
      drift.phase += dt * 0.18;
      const p = drift.phase;
      const x = 0.5 + 0.36 * Math.sin(p * 0.9) + 0.08 * Math.sin(p * 2.3);
      const y = 0.5 + 0.3 * Math.cos(p * 1.25) + 0.08 * Math.cos(p * 2.9);
      const fx = (x - drift.x) * engine.aspect;
      const fy = y - drift.y;
      const length = Math.hypot(fx, fy);
      if (length > 0 && length < 0.1) {
        const push = (Math.min(length * 4, 0.028) / length) * strength;
        engine.stir({ from: [drift.x, drift.y], to: [x, y], force: [fx * push, fy * push], radius: Math.min(0.066, engine.aspect * 0.09) * SPREAD_SCALE });
      }
      drift.x = x;
      drift.y = y;
    }

    engine.step(dt);
    engine.render();

    // 4. Nothing moving and nobody here: stop drawing until the next input.
    if (idle > DRIFT_LIMIT && engine.energy < 0.004) {
      cancelAnimationFrame(raf);
      raf = 0;
      engine.clear();
    }
  }

  const onPointerMove = (event: PointerEvent) => { if (event.pointerType !== "touch") point(event.clientX, event.clientY); };
  const onTouch = (event: TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;
    if (event.type === "touchstart") placed = false;
    point(touch.clientX, touch.clientY);
  };
  const onScroll = () => {
    scrollDelta += window.scrollY - scrollY;
    scrollY = window.scrollY;
    wake();
  };

  // Hover: spin the fluid around whatever the visitor is pointing at.
  const onPointerOver = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const target = (event.target as Element | null)?.closest?.("a, button, [data-swirl]") ?? null;
    if (target === hovered) return;
    hovered = target;
    if (!target) return;
    const box = target.getBoundingClientRect();
    if (box.width > width * 0.98 && box.height > height * 0.9) return;
    const x = (clamp(box.left + box.width / 2, 0, width)) / width;
    const y = 1 - clamp(box.top + box.height / 2, 0, height) / height;
    spin = -spin;
    engine.stir({ from: [x, y], to: [x, y], swirl: 0.08 * spin, radius: clamp(Math.max(box.width, box.height) / 2 / height * 0.24, 0.019, 0.061) * SPREAD_SCALE });
    wake();
  };

  const onPointerDown = (event: PointerEvent) => {
    const at: [number, number] = [event.clientX / width, 1 - event.clientY / height];
    spin = -spin;
    engine.stir({ from: at, to: at, swirl: 0.22 * spin, radius: 0.052 * SPREAD_SCALE });
    wake();
  };

  // Page transitions send one wide upward current through the new page.
  const onSweep = () => {
    engine.stir({ from: [0.05, 0.12], to: [0.95, 0.12], force: [0, 0.19], radius: 0.087 * SPREAD_SCALE });
    wake();
  };

  const onVisibility = () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else wake();
  };
  const onLost = (event: Event) => { event.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; on.fail(); };

  const passive = { passive: true } as const;
  resize();
  window.addEventListener("resize", resize, passive);
  window.addEventListener("scroll", onScroll, passive);
  window.addEventListener("pointermove", onPointerMove, passive);
  window.addEventListener("pointerover", onPointerOver, passive);
  window.addEventListener("pointerdown", onPointerDown, passive);
  window.addEventListener("touchstart", onTouch, passive);
  window.addEventListener("touchmove", onTouch, passive);
  window.addEventListener("fluid:sweep", onSweep);
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onLost);

  // Opening gesture: one soft current across the first screen.
  engine.stir({ from: [0.62, 0.3], to: [0.9, 0.62], force: [-0.1, 0.13], radius: 0.069 * SPREAD_SCALE });
  wake();
  lastInput = performance.now() - DRIFT_DELAY;

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerover", onPointerOver);
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("touchstart", onTouch);
    window.removeEventListener("touchmove", onTouch);
    window.removeEventListener("fluid:sweep", onSweep);
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onLost);
    engine.dispose();
    canvas.remove();
  };
}

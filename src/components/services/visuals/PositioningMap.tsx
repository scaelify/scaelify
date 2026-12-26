"use client";

import { useRef, useState } from "react";

/* Everyone clusters in the middle. Move "You" and read where it lands. */

const others = [[46, 55], [53, 48], [41, 47], [57, 58], [49, 63], [38, 58], [60, 50], [51, 40], [45, 66]];
const centre = { x: 49, y: 54 };

const reading = ({ x, y }: { x: number; y: number }) => {
  if (Math.hypot(x - centre.x, y - centre.y) < 17) return "In the crowd. People will compare you on price.";
  if (x >= 50) return y < 50 ? "Bold and distinctive. Hard to mistake for anyone else." : "Quiet and distinctive. The one people recommend.";
  return y < 50 ? "Bold but familiar. Noticed today, forgotten tomorrow." : "Quiet and familiar. Easy to scroll past.";
};

const clamp = (value: number) => Math.min(94, Math.max(6, value));

export default function PositioningMap() {
  const map = useRef<HTMLDivElement>(null);
  const [you, setYou] = useState({ x: 81, y: 21 });

  const place = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" && event.type === "pointermove" && !event.buttons) return;
    const box = map.current!.getBoundingClientRect();
    setYou({ x: clamp(((event.clientX - box.left) / box.width) * 100), y: clamp(((event.clientY - box.top) / box.height) * 100) });
  };

  const nudge = (event: React.KeyboardEvent) => {
    const step = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[event.key];
    if (!step) return;
    event.preventDefault();
    setYou((at) => ({ x: clamp(at.x + step[0]), y: clamp(at.y + step[1]) }));
  };

  return (
    <figure>
      <div ref={map} onPointerMove={place} onPointerDown={place} className="relative aspect-square w-full cursor-crosshair touch-pan-y select-none overflow-hidden rounded-3xl bg-ink text-paper sm:aspect-[5/4] lg:aspect-square">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-paper/20" />
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-paper/20" />
        <span className="absolute left-1/2 top-5 -translate-x-1/2 bg-ink px-3 text-sm font-semibold">Bold</span>
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-ink px-3 text-sm font-semibold">Quiet</span>
        <span className="absolute left-4 top-1/2 -translate-y-1/2 bg-ink py-1 pr-2 text-sm font-semibold">Familiar</span>
        <span className="absolute right-4 top-1/2 -translate-y-1/2 bg-ink py-1 pl-2 text-sm font-semibold">Distinctive</span>
        {others.map(([x, y]) => <span key={`${x}-${y}`} aria-hidden="true" style={{ left: `${x}%`, top: `${y}%` }} className="absolute -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-smoke/70" />)}
        <button type="button" onKeyDown={nudge} aria-label="Your brand on the map. Use the arrow keys to move it." aria-describedby="positioning-reading"
          style={{ left: `${you.x}%`, top: `${you.y}%` }}
          className="absolute -ml-8 -mt-8 flex h-16 w-16 cursor-crosshair items-center justify-center rounded-full bg-[var(--amber)] text-sm font-bold text-ink transition-[left,top] duration-300 ease-out">You</button>
      </div>
      <figcaption className="mt-4 flex min-h-[3.25rem] flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span id="positioning-reading" aria-live="polite" className="text-lg font-semibold">{reading(you)}</span>
        <span className="text-sm opacity-65">Move the dot</span>
      </figcaption>
    </figure>
  );
}

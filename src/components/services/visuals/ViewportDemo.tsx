"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* A real responsive layout (container queries), resized by the slider. */

/* Same breakpoints as the ".mini" container queries in globals.css. */
const label = (pixels: number) => (pixels >= 430 ? "Desktop" : pixels >= 300 ? "Tablet" : "Phone");

export default function ViewportDemo() {
  const [width, setWidth] = useState(100);
  const [pixels, setPixels] = useState(600);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!page.current) return;
    const observer = new ResizeObserver(([entry]) => setPixels(entry.contentRect.width));
    observer.observe(page.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure>
      <div className="flex aspect-[4/5] justify-center overflow-hidden rounded-3xl bg-coal p-3 sm:aspect-square sm:p-5">
        <div ref={page} className="mini" style={{ width: `${width}%` }} aria-hidden="true">
          <div className="mini-bar"><i /><i /><i /></div>
          <div className="mini-page">
            <div className="mini-nav"><b>SCAELIFY</b><span>Work</span><span>About</span><em>Talk</em></div>
            <p className="mini-title">Scale smarter</p>
            <div className="mini-hero"><Image src="/assets/images/brand-2.jpg" alt="" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" /></div>
            <div className="mini-cards">
              {["seen", "light-figure", "street-blur"].map((id) => <div key={id}><Image src={`/assets/thumbnails/${id}.jpg`} alt="" fill sizes="200px" className="object-cover" /></div>)}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-5">
        <label className="flex items-center gap-5">
          <span className="w-20 shrink-0 text-lg font-semibold">{label(pixels)}</span>
          <input type="range" min={34} max={100} value={width} onChange={(e) => setWidth(Number(e.target.value))} aria-label="Screen width" aria-valuetext={label(pixels)} className="slider" />
        </label>
        <span className="mt-1 block text-sm opacity-65">Drag to resize. The layout rearranges itself.</span>
      </figcaption>
    </figure>
  );
}

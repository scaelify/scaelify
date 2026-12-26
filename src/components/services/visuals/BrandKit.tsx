"use client";

import { useState } from "react";
import Image from "next/image";

/* The SCAELIFY system itself: switch the colourway and every piece follows. */

const ways = [
  { name: "Ink", bg: "#0D1417", fg: "#EDEAE2", accent: "#F49432" },
  { name: "Paper", bg: "#F4F1EA", fg: "#070B0D", accent: "#9DB8BF" },
  { name: "Amber", bg: "#F49432", fg: "#070B0D", accent: "#EDEAE2" },
  { name: "Mist", bg: "#9DB8BF", fg: "#070B0D", accent: "#F49432" },
];

export default function BrandKit() {
  const [way, setWay] = useState(ways[2]);

  return (
    <figure style={{ "--kit-bg": way.bg, "--kit-fg": way.fg, "--kit-accent": way.accent } as React.CSSProperties}>
      <div className="kit" role="img" aria-label={`SCAELIFY logo, app icon, type and colour in the ${way.name} colourway`}>
        <div className="kit-tile kit-tile--mark"><span className="kit-mark" /></div>
        <div className="kit-tile kit-tile--type"><span className="text-[clamp(3.5rem,9vw,8rem)] font-extrabold leading-none tracking-tighter">Aa</span><span className="text-sm font-semibold">Archivo ExtraBold</span></div>
        <div className="kit-tile kit-tile--accent" />
        <div className="kit-tile kit-tile--logo"><span className="kit-logo" /></div>
        <div className="kit-tile kit-tile--photo"><Image src="/assets/images/brand-1.jpg" alt="" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" /></div>
      </div>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex gap-3" role="group" aria-label="Colourway">
          {ways.map((option) => (
            <button key={option.name} type="button" onClick={() => setWay(option)} aria-pressed={option === way} aria-label={option.name}
              style={{ background: option.bg }} className={`h-11 w-11 rounded-full border border-white/30 transition-transform duration-300 ${option === way ? "scale-110 ring-2 ring-paper ring-offset-4 ring-offset-ink" : ""}`} />
          ))}
        </div>
        <span className="text-sm opacity-65">Pick a colour. Everything follows.</span>
      </figcaption>
    </figure>
  );
}

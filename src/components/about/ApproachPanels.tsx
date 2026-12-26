"use client";

import { useState } from "react";
import Image from "next/image";
import { approachPanels } from "@/data/about";

/** Three panels that trade space: side by side on desktop, stacked on small screens.
    Opens on hover, tap or keyboard. */
export default function ApproachPanels() {
  const [open, setOpen] = useState(0);

  return (
    <ul data-reveal className="mt-12 flex flex-col gap-3 md:mt-16 lg:h-[38rem] lg:flex-row lg:gap-4">
      {approachPanels.map((panel, i) => {
        const isOpen = open === i;
        const id = `approach-${panel.title.toLowerCase()}`;
        return (
          <li key={panel.title} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            className={`panel relative flex overflow-hidden rounded-3xl bg-coal lg:min-w-0 ${isOpen ? "is-open" : ""}`}>
            <Image src={panel.image} alt={panel.alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="panel-image object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
            <div className="relative flex w-full flex-col justify-end p-6 lg:p-5 xl:p-8">
              <h3>
                <button type="button" onClick={() => setOpen(i)} aria-expanded={isOpen} aria-controls={id}
                  className="block text-left text-[2.25rem] lg:text-[clamp(1.5rem,2.65vw,3.4rem)] font-bold leading-none tracking-[-0.03em] after:absolute after:inset-0 after:content-['']">{panel.title}</button>
              </h3>
              <div id={id} className={`expand ${isOpen ? "is-open" : ""}`}>
                <div>
                  <div className="lg:w-[32rem] lg:max-w-[46vw]">
                    <p className="pt-3 text-xl font-semibold">{panel.line}</p>
                    <p className="mt-3 text-base leading-relaxed text-paper/85">{panel.text}</p>
                    <p className="mt-5 text-[15px] font-semibold text-paper/85">{panel.does.join(" / ")}</p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

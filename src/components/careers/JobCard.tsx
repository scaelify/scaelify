"use client";

import { useState } from "react";
import { ArrowDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Position } from "@/data/careers";
import { useApplication } from "./ApplicationContext";

export default function JobCard({ position }: { position: Position }) {
  const { apply } = useApplication();
  const [open, setOpen] = useState(false);
  const id = `${position.id}-more`;

  return (
    <li data-reveal className="border-b border-ink/25">
      <article data-swirl className="grid gap-6 py-9 md:py-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h3 className="text-[clamp(1.75rem,3.5vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.03em]">{position.title}</h3>
          <p className="mt-4 text-base font-semibold">{position.type}, {position.experience}</p>
          <p className="mt-1 text-base text-ink/75">{position.team} team, {position.location}</p>
        </div>
        <div className="lg:col-span-7">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-10">
            <div className="max-w-xl">
              <p className="text-lg leading-relaxed text-ink/85">{position.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                {position.skills.map((skill) => <li key={skill} className="rounded-full border border-ink/30 px-3.5 py-1.5 text-sm font-semibold">{skill}</li>)}
              </ul>
            </div>
            <Button on="paper" onClick={() => apply(position.id)} aria-label={`Apply now for ${position.title}`} className="shrink-0">Apply now <ArrowDown size={15} /></Button>
          </div>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} aria-label={`What you’ll do as ${position.title}`} className="mt-5 inline-flex items-center gap-2 py-2 text-base font-semibold">
            What you’ll do <Plus size={18} className={`transition-transform duration-500 ${open ? "rotate-45" : ""}`} />
          </button>
          <div id={id} className={`expand ${open ? "is-open" : ""}`}>
            <ul className="max-w-xl list-disc space-y-2 pl-5 text-base leading-relaxed text-ink/80">
              {position.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </article>
    </li>
  );
}

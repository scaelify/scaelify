"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Service } from "@/data/services";
import type { Tone } from "@/components/ui/Band";

/* An open card flips to the opposite tone, so the one you're reading stands out. */
const looks = {
  ink: { closed: "border-white/15 mouse:hover:border-white/45", open: "border-paper bg-paper text-ink" },
  paper: { closed: "border-ink/20 mouse:hover:border-ink/60", open: "border-ink bg-ink text-paper" },
} as const;

export default function ServiceCards({ service, tone }: { service: Service; tone: Tone }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="mt-10 space-y-3">
      {service.items.map((item, i) => {
        const isOpen = open === i;
        const id = `${service.slug}-${i}`;
        return (
          <li key={item.title} data-reveal>
            <article data-swirl className={`rounded-2xl border transition-colors duration-500 ${looks[tone][isOpen ? "open" : "closed"]}`}>
              <h4>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={id}
                  className="flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left text-lg font-bold tracking-tight md:px-7 md:text-2xl">
                  {item.title}
                  <Plus aria-hidden="true" className={`h-6 w-6 shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} />
                </button>
              </h4>
              <div id={id} className={`expand ${isOpen ? "is-open" : ""}`}>
                <div>
                  <div className="flex flex-col gap-5 px-5 pb-6 md:flex-row md:items-end md:justify-between md:px-7">
                    <p className="max-w-md text-base leading-relaxed opacity-80">{item.text}</p>
                    <Link href={`/contact?service=${service.slug}`} aria-label={`Ask us about ${item.title}`} className="inline-flex shrink-0 items-center gap-1.5 py-1 text-sm font-semibold underline underline-offset-4">Ask us about it <ArrowUpRight size={15} /></Link>
                  </div>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

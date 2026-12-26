"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { prefersReducedMotion } from "@/lib/scroll";

/* What people type changes as they get closer to buying. So should the page they land on. */

const stages = [
  { stage: "Curious", query: "what does a brand strategy include", page: "A guide", answer: "Answer the question properly. No form in the way." },
  { stage: "Comparing", query: "branding agency in ahmedabad", page: "A services page", answer: "Show the work, the scope and who you’d be dealing with." },
  { stage: "Ready", query: "scaelify contact", page: "A contact page", answer: "Load fast. Ask only what’s needed. Reply." },
];

export default function SearchIntent() {
  const [index, setIndex] = useState(1);
  const { query, page, answer } = stages[index];
  const [typed, setTyped] = useState(query);

  useEffect(() => {
    if (prefersReducedMotion()) { setTyped(query); return; }
    let length = 0;
    setTyped("");
    const timer = window.setInterval(() => {
      length += 1;
      setTyped(query.slice(0, length));
      if (length >= query.length) window.clearInterval(timer);
    }, 38);
    return () => window.clearInterval(timer);
  }, [query]);

  return (
    <figure className="flex aspect-[4/5] flex-col justify-between rounded-3xl bg-ink p-5 text-paper sm:aspect-square sm:p-9">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Stage of the search">
        {stages.map(({ stage }, i) => (
          <button key={stage} type="button" onClick={() => setIndex(i)} aria-pressed={i === index}
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-5 ${i === index ? "border-[var(--amber)] bg-[var(--amber)] text-ink" : "border-paper/35 hover:border-paper"}`}>{stage}</button>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-full bg-paper px-5 py-4 text-ink sm:gap-4 sm:px-7 sm:py-5">
        <Search size={20} className="shrink-0" aria-hidden="true" />
        <p className="min-w-0 text-sm font-medium leading-snug sm:text-lg"><span className="sr-only">{query}</span><span aria-hidden="true">{typed}<span className="caret" /></span></p>
      </div>
      <figcaption aria-live="polite" className="min-h-[9rem]">
        <span className="block text-sm text-paper/70">They need</span>
        <span className="mt-1 block text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-none tracking-tight">{page}</span>
        <span className="mt-4 block max-w-sm text-base leading-relaxed text-paper/75">{answer}</span>
      </figcaption>
    </figure>
  );
}

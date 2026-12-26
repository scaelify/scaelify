"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { openPositions } from "@/data/careers";
import { prefersReducedMotion } from "@/lib/scroll";
import { useApplication } from "./ApplicationContext";

const titles = openPositions.length ? openPositions.map((position) => position.title) : ["your role here"];

/** A name line in the hero. What you type is carried into the application form. */
export default function SignName() {
  const { name, setName } = useApplication();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (titles.length < 2 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % titles.length), 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="fade-up mt-14 max-w-4xl md:mt-20" style={{ "--i": 2 } as React.CSSProperties}>
      <label className="block">
        <span className="sr-only">Your name (carried into the application form below)</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" autoComplete="name" maxLength={60}
          className="field !py-2 !text-[clamp(1.75rem,5.5vw,4.5rem)] font-bold !leading-[1.15] tracking-[-0.03em]" />
      </label>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p className="text-lg text-paper/80 md:text-xl"><span key={index} className="role-swap">{titles[index]}</span>, SCAELIFY</p>
        <a href="#roles" className="inline-flex items-center gap-2 py-2 text-sm font-semibold underline underline-offset-4">See the roles <ArrowDown size={15} /></a>
      </div>
    </div>
  );
}

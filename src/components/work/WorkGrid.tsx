"use client";

import { useState } from "react";
import Band from "@/components/ui/Band";
import { filters } from "@/data/content";
import type { WorkItem } from "@/data/work";
import WorkCard from "./WorkCard";
import WorkFeature from "./WorkFeature";

type Filter = (typeof filters)[number];

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? items : items.filter((item) => item.category === filter);
  const features = filter === "All" ? shown.filter((item) => item.featured) : [];
  const cards = shown.filter((item) => !features.includes(item));
  const options = filters.filter((f) => f === "All" || items.some((item) => item.category === f));

  return (
    <Band space="none" className="pb-20 md:pb-32" aria-label="Projects">
      <div className="fade-up flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6">
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
          {options.map((option) => (
            <button key={option} type="button" onClick={() => setFilter(option)} aria-pressed={filter === option}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${filter === option ? "border-paper bg-paper text-ink" : "border-paper/30 hover:border-paper"}`}>{option}</button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-paper/70">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      </div>

      <div key={filter} className="work-grid mt-10 md:mt-14">
        {features.length > 0 && (
          <div className="mb-20 space-y-20 md:mb-28 md:space-y-28">
            {features.map((item, i) => <WorkFeature key={item.id} item={item} flip={i % 2 === 1} priority={i === 0} />)}
          </div>
        )}
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-20">
          {cards.map((item) => <WorkCard key={item.id} item={item} />)}
        </div>
      </div>
    </Band>
  );
}

import Link from "next/link";
import type { WorkItem } from "@/data/work";
import WorkMedia from "./WorkMedia";

/** Large spread for featured projects. */
export default function WorkFeature({ item, flip, priority }: { item: WorkItem; flip: boolean; priority: boolean }) {
  const titleLines = item.title.split(/\s+[—–]\s+/);

  return (
    <article>
      <Link href={`/work/${item.id}`} data-preview className="card group grid gap-7 rounded-2xl lg:grid-cols-12 lg:items-end lg:gap-10">
        <WorkMedia item={item} priority={priority} sizes="(max-width: 1024px) 100vw, 66vw"
          className={`aspect-[4/5] sm:aspect-[16/10] lg:col-span-8 ${flip ? "lg:order-2" : ""}`} />
        <div className="lg:col-span-4 lg:pb-2">
          <p className="text-sm font-semibold text-accent">{item.status}</p>
          <h2 className="mt-3 text-[clamp(2.2rem,4.6vw,4.4rem)] font-bold leading-[.98] tracking-[-0.03em]">{titleLines.map((part) => <span key={part} className="block">{part}</span>)}</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-paper/75 md:text-lg">{item.headline}</p>
          <p className="mt-5 text-[15px] text-paper/70">{item.disciplines.join(", ")}</p>
        </div>
      </Link>
    </article>
  );
}

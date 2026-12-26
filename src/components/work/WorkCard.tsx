import Link from "next/link";
import type { WorkItem } from "@/data/work";
import WorkMedia from "./WorkMedia";

export default function WorkCard({ item }: { item: WorkItem }) {
  const wide = item.ratio === "landscape";
  return (
    <article data-reveal className={wide ? "sm:col-span-2 lg:col-span-8" : "lg:col-span-4"}>
      <Link href={`/work/${item.id}`} data-preview className="card group block rounded-2xl">
        <WorkMedia item={item} className={wide ? "aspect-[4/3] sm:aspect-[16/10] lg:aspect-[1.53]" : "aspect-[3/4]"}
          sizes={wide ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"} />
        <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">{item.title}</h2>
          <span className="shrink-0 text-sm text-paper/70">{item.category}</span>
        </div>
        <p className="mt-1 px-1 text-[15px] text-paper/70">{item.status}</p>
      </Link>
    </article>
  );
}

import Link from "next/link";
import type { WorkItem } from "@/data/work";
import WorkMedia from "./WorkMedia";

export default function WorkCard({ item }: { item: WorkItem }) {
  return (
    <article data-reveal className="lg:col-span-6">
      <Link href={`/work/${item.id}`} data-preview className="card group block rounded-2xl">
        <WorkMedia item={item} className="aspect-[4/3] sm:aspect-[16/10]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw" />
        <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">{item.title}</h2>
          {item.category && <span className="shrink-0 text-sm text-paper/70">{item.category}</span>}
        </div>
        {item.status && <p className="mt-1 px-1 text-[15px] text-paper/70">{item.status}</p>}
      </Link>
    </article>
  );
}

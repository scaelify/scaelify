import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Band from "@/components/ui/Band";
import type { WorkItem } from "@/data/work";
import WorkMedia from "./WorkMedia";

export default function NextProject({ item }: { item: WorkItem }) {
  return (
    <Band tone="paper" space="tight">
      <Link href={`/work/${item.id}`} data-preview className="card group flex flex-col gap-8 rounded-2xl sm:flex-row sm:items-center sm:justify-between">
        <span>
          <span className="flex items-center gap-2 text-sm font-semibold text-ink/70">Next project <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-2" /></span>
          <span className="display-3 mt-3 block !text-[clamp(2rem,6vw,5.6rem)] !leading-[.98]">{item.title}</span>
        </span>
        <WorkMedia item={item} sizes="(max-width: 640px) 100vw, 320px" className="aspect-[4/3] w-full shrink-0 text-paper sm:w-56 lg:w-80" />
      </Link>
    </Band>
  );
}

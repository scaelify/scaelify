import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { coverOf, type WorkItem } from "@/data/work";

/** Cover image with the film playing over it. The link around it must carry data-preview. */
export default function WorkMedia({ item, sizes, className, priority }: { item: WorkItem; sizes: string; className: string; priority?: boolean }) {
  return (
    <div className={`card-media relative overflow-hidden rounded-2xl bg-coal ${className}`}>
      {coverOf(item) ? (
        <Image src={coverOf(item)} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center px-6 text-center text-2xl font-bold text-paper/45 md:text-3xl">
          {item.title}
        </div>
      )}
      <span aria-hidden="true" className="card-arrow absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-paper/40 bg-ink/50 backdrop-blur"><ArrowUpRight size={18} /></span>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";

export default function FeaturedWork() {
  const project = projects[0];
  if (!project) return null;

  return (
    <section className="band bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal className="display-2">Featured<span className="text-smoke">Project</span></h2>
          <p data-reveal className="eyebrow text-smoke">SELECTED CLIENT WORK</p>
        </div>

        <Link href={`/work/${project.id}`} data-clip className="group relative mt-10 block aspect-[4/5] overflow-hidden rounded-3xl bg-coal sm:aspect-[16/10] lg:aspect-[21/10]">
          {project.thumbnail ? (
            <Image src={project.thumbnail} alt={project.title} fill priority sizes="(max-width: 1600px) 100vw, 1520px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-4xl font-bold text-paper/35 md:text-6xl">
              {project.title}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 md:p-9">
            <div>
              <p className="eyebrow text-accent">{project.status}</p>
              <p className="mt-2 text-4xl font-bold uppercase tracking-tight md:text-6xl">{project.title}</p>
              {project.description && <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/65">{project.description}</p>}
            </div>
            <span aria-hidden="true" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-paper/45 bg-ink/40 backdrop-blur transition-colors group-hover:bg-paper group-hover:text-ink">
              <ArrowUpRight size={19} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

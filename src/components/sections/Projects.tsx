"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { filters, projects, type Project } from "@/data/content";

function Card({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const play = () => videoRef.current?.play().catch(() => {});
  const stop = () => { if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0; } };

  return (
    <article className="card group" data-reveal>
      <button type="button" onClick={() => onOpen(p)} onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}
        className="block w-full text-left" aria-label={`Open project: ${p.title}`}>
        <div className={`card-media relative overflow-hidden rounded-2xl bg-coal ${p.ratio === "portrait" ? "aspect-[3/4]" : "aspect-[16/10]"}`}>
          {p.kind === "video" ? (
            <>
              <Image src={p.poster!} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
              <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover" muted loop playsInline preload="none" poster={p.poster} aria-hidden="true">
                <source src={p.src} type="video/mp4" />
              </video>
            </>
          ) : (
            <Image src={p.src} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
          )}
          <span className="absolute left-4 top-4 rounded-full bg-ink/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-paper backdrop-blur">{p.category}</span>
          <span className="card-arrow absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/40 bg-ink/40 backdrop-blur">
            {p.kind === "video" ? <Play size={15} /> : <ArrowUpRight size={16} />}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 px-1 pt-4">
          <div>
            <h3 className="text-xl font-bold tracking-tight md:text-2xl">{p.title}</h3>
            <p className="mt-1 line-clamp-2 max-w-md text-sm leading-relaxed text-paper/55">{p.description}</p>
          </div>
          <span className="mt-1 hidden shrink-0 text-xs uppercase tracking-[0.2em] text-smoke sm:block">{p.kind === "video" ? "Film" : "Case"}</span>
        </div>
      </button>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);
  const list = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter]);
  const count = (f: string) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <section id="work" className="bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <p data-reveal className="eyebrow text-smoke">Selected Cases</p>
        <h2 data-reveal className="display-2 mt-4">Selected<br />Work</h2>
        <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-paper/60">
          A selection of creative edits, brand films and digital work from the SCAELIFY studio library. Hover to preview — tap to watch.
        </p>

        <div data-reveal className="mt-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.16em] transition-all ${filter === f ? "border-paper bg-paper text-ink" : "border-white/25 text-paper/75 hover:border-paper/60 hover:text-paper"}`}>
              {f} <sup className="ml-1 opacity-60">({count(f)})</sup>
            </button>
          ))}
        </div>

        <div key={filter} className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (<Card key={p.id} p={p} onOpen={setActive} />))}
        </div>
        {list.length === 0 && <p className="mt-12 text-paper/60">No projects in this category yet.</p>}
      </div>

      {/* project modal */}
      {active && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <div className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-accent">{active.category} — {active.kind === "video" ? "Film" : "Case"}</p>
                <h3 className="mt-1 text-3xl font-bold uppercase tracking-tight md:text-4xl">{active.title}</h3>
              </div>
              <button onClick={() => setActive(null)} aria-label="Close project" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/35 hover:bg-paper hover:text-ink transition-colors"><X size={18} /></button>
            </div>
            <div className={`relative overflow-hidden rounded-2xl bg-coal ${active.ratio === "portrait" ? "mx-auto aspect-[3/4] max-h-[70vh] w-auto" : "aspect-video w-full"}`}>
              {active.kind === "video" ? (
                <video className="h-full w-full object-contain" controls autoPlay muted loop playsInline poster={active.poster}>
                  <source src={active.src} type="video/mp4" />
                </video>
              ) : (
                <Image src={active.src} alt={active.title} fill sizes="900px" className="object-cover" />
              )}
            </div>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper/65">{active.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}

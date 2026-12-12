
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { projects, type Project } from "@/data/content";

function Card({
  p,
  onOpen,
  wide = false,
}: {
  p: Project;
  onOpen: (p: Project) => void;
  wide?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    videoRef.current?.play().catch(() => {});
  };

  const stop = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <article
      className={`card group ${wide ? "lg:col-span-2" : "lg:col-span-1"}`}
      data-reveal
    >
      <button
        type="button"
        onClick={() => onOpen(p)}
        onMouseEnter={play}
        onMouseLeave={stop}
        onFocus={play}
        onBlur={stop}
        className="block w-full text-left"
        aria-label={`Open project: ${p.title}`}
      >
        {/* PROJECT MEDIA */}
        <div
          className={`card-media media-no-fluid relative overflow-hidden rounded-2xl bg-coal ${
            wide
              ? "aspect-[16/9]"
              : p.ratio === "portrait"
                ? "aspect-[3/4]"
                : "aspect-[16/10]"
          }`}
        >
          {p.kind === "video" ? (
            <>
              <Image
                src={p.poster!}
                alt={p.title}
                fill
                sizes={
                  wide
                    ? "(max-width:1024px) 100vw, 66vw"
                    : "(max-width:768px) 100vw, 33vw"
                }
                className="object-cover"
              />

              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                loop
                playsInline
                preload="none"
                poster={p.poster}
                aria-hidden="true"
              >
                <source src={p.src} type="video/mp4" />
              </video>
            </>
          ) : (
            <Image
              src={p.src}
              alt={p.title}
              fill
              sizes={
                wide
                  ? "(max-width:1024px) 100vw, 66vw"
                  : "(max-width:768px) 100vw, 33vw"
              }
              className="object-cover"
            />
          )}

          {/* PLAY / ARROW ICON */}
          <span className="card-arrow absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/40 bg-ink/40 backdrop-blur">
            {p.kind === "video" ? (
              <Play size={15} />
            ) : (
              <ArrowUpRight size={16} />
            )}
          </span>
        </div>

        {/* PROJECT DETAILS */}
        <div className="flex items-start justify-between gap-4 px-1 pt-4">
          <div>
            <h3 className="text-xl font-bold tracking-tight md:text-2xl">
              {p.title}
            </h3>

            <p className="mt-1 line-clamp-2 max-w-md text-sm leading-relaxed text-paper/55">
              {p.description}
            </p>
          </div>

          <span className="mt-1 hidden shrink-0 text-xs uppercase tracking-[0.2em] text-smoke sm:block">
            {p.kind === "video" ? "Film" : "Case"}
          </span>
        </div>
      </button>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  // Show only 7 projects
  const displayedProjects = projects.slice(0, 7);

  return (
    <section id="work" className="bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">

        {/* SECTION HEADING */}
        <p data-reveal className="eyebrow text-smoke">
          Selected Cases
        </p>

        <h2 data-reveal className="display-2 mt-4">
          Selected
          <br />
          Work
        </h2>

        <p
          data-reveal
          className="mt-6 max-w-xl text-base leading-relaxed text-paper/60"
        >
          A selection of creative edits, brand films and digital work
          from the SCAELIFY studio library. Hover to preview — tap to watch.
        </p>

        {/* ASYMMETRIC PROJECT GRID */}
        <div className="mt-12 grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">

          {displayedProjects.map((p, index) => (
            <Card
              key={p.id}
              p={p}
              onOpen={setActive}
              wide={index === 0 || index === 3}
            />
          ))}

        </div>

        {/* EMPTY STATE */}
        {displayedProjects.length === 0 && (
          <p className="mt-12 text-paper/60">
            No projects available yet.
          </p>
        )}
      </div>

      {/* PROJECT MODAL */}
      {active && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-accent">
                  {active.category} —{" "}
                  {active.kind === "video" ? "Film" : "Case"}
                </p>

                <h3 className="mt-1 text-3xl font-bold uppercase tracking-tight md:text-4xl">
                  {active.title}
                </h3>
              </div>

              <button
                onClick={() => setActive(null)}
                aria-label="Close project"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/35 transition-colors hover:bg-paper hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            {/* MODAL MEDIA */}
            <div
              className={`media-no-fluid relative overflow-hidden rounded-2xl bg-coal ${
                active.ratio === "portrait"
                  ? "mx-auto aspect-[3/4] max-h-[70vh] w-auto"
                  : "aspect-video w-full"
              }`}
            >
              {active.kind === "video" ? (
                <video
                  className="h-full w-full object-contain"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={active.poster}
                >
                  <source src={active.src} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={active.src}
                  alt={active.title}
                  fill
                  sizes="900px"
                  className="object-cover"
                />
              )}
            </div>

            {/* MODAL DESCRIPTION */}
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper/65">
              {active.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

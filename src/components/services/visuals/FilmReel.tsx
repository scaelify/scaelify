"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FilmPlayer from "@/components/media/FilmPlayer";

const films = [
  { id: "seen", title: "Seen", job: "Stop the scroll" },
  { id: "street-blur", title: "Street Blur", job: "Be recognised" },
  { id: "burning-chair", title: "Burning Chair", job: "Hold the shot" },
];

export default function FilmReel() {
  const [current, setCurrent] = useState(films[0]);

  return (
    <figure className="grid grid-cols-[1fr_4.5rem] gap-3 sm:grid-cols-[1fr_7rem] sm:gap-4">
      <FilmPlayer key={current.id} src={`/assets/videos/${current.id}.mp4`} poster={`/assets/thumbnails/${current.id}.jpg`} title={current.title} className="aspect-[4/5] rounded-3xl" />
      <div className="flex flex-col gap-3 sm:gap-4" role="group" aria-label="Choose a film">
        {films.map((film) => (
          <button key={film.id} type="button" onClick={() => setCurrent(film)} aria-pressed={film === current} aria-label={`${film.title}: ${film.job}`}
            className={`relative flex-1 overflow-hidden rounded-xl transition-opacity duration-300 ${film === current ? "ring-2 ring-[var(--amber)] ring-offset-4 ring-offset-paper" : "opacity-60 hover:opacity-100"}`}>
            <Image src={`/assets/thumbnails/${film.id}.jpg`} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
      </div>
      <figcaption className="col-span-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-lg font-semibold">{current.job}</span>
        <Link href={`/work/${current.id}`} className="inline-flex items-center gap-1 py-1 text-sm font-semibold underline underline-offset-4">{current.title}, studio concept <ArrowUpRight size={14} /></Link>
      </figcaption>
    </figure>
  );
}

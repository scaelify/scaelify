import { Play } from "lucide-react";

export default function FeaturedWork() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal className="display-2">Fresh<span className="text-smoke">Drop</span></h2>
          <p data-reveal className="eyebrow text-smoke">Latest from the studio</p>
        </div>

        <figure data-clip className="group relative mt-10 overflow-hidden rounded-3xl">
          <video className="aspect-[4/5] w-full object-cover sm:aspect-[16/10] lg:aspect-[21/10]" autoPlay muted loop playsInline preload="metadata"
            poster="/assets/thumbnails/seen.jpg" aria-label="Fresh Drop — Seen, a cinematic SCAELIFY creative edit">
            <source src="/assets/videos/seen.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25" />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 md:p-9">
            <div>
              <p className="eyebrow text-accent">Fresh Drop — Creative Edit</p>
              <p className="mt-2 text-4xl font-bold uppercase tracking-tight md:text-6xl">Seen</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/65">A wall of screens. One silhouette. A short film about attention — and how a brand earns it.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-paper/35 bg-ink/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur">
              <Play size={13} /> Now playing
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

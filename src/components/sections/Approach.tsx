"use client";
import Image from "next/image";
import { approach } from "@/data/content";

export default function Approach() {
  return (
    <section id="approach" className="bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p data-reveal className="eyebrow text-smoke">SCAELIFY Approach</p>
          <p data-reveal className="text-sm text-paper/50">Hover a stage — see it in motion</p>
        </div>

        <div className="mt-10 border-t border-white/12">
          {approach.map((s) => (
            <article key={s.n} data-reveal className="row-wash group relative border-b border-white/12 px-2 py-8 md:px-4 md:py-10">
              <div className="grid items-center gap-5 md:grid-cols-12">
                <span className="wash-dim text-sm font-semibold text-smoke md:col-span-1">({s.n})</span>
                <h3 className="text-[clamp(2rem,5.5vw,4.6rem)] font-bold uppercase leading-none tracking-tight md:col-span-6">{s.title}</h3>
                <div className="md:col-span-3">
                  <p className="text-lg font-semibold leading-tight"><span>{s.a}</span><br /><span className="wash-dim text-paper/45">{s.b}</span></p>
                  <p className="wash-dim mt-3 max-w-sm text-sm leading-relaxed text-paper/55">{s.text}</p>
                </div>
                {/* hover video preview (desktop) / static poster (touch) */}
                <div className="relative md:col-span-2">
                  <div className="wash-img relative aspect-[4/5] w-32 overflow-hidden rounded-xl opacity-100 transition-all duration-500 md:ml-auto md:w-full md:opacity-90 md:[transform:scale(.92)_rotate(2deg)]">
                    <Image src={s.poster} alt={`${s.title} — SCAELIFY in motion`} fill sizes="220px" className="object-cover" />
                    <video className="absolute inset-0 hidden h-full w-full object-cover md:group-hover:block" muted loop playsInline preload="none"
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})} onMouseLeave={(e) => e.currentTarget.pause()}
                      poster={s.poster} aria-hidden="true">
                      <source src={s.video} type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

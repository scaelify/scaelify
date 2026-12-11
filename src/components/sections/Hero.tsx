import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";

const word = "SCAELIFY".split("");

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink pt-28 md:pt-36">
      {/* faint grid backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,#EDEAE2_1px,transparent_1px),linear-gradient(to_bottom,#EDEAE2_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
        <div data-hero-fade className="flex flex-wrap items-center justify-between gap-3 border-y border-white/12 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper/70">
          <span className="inline-flex items-center gap-2"><Asterisk size={14} className="animate-spin-slow text-accent" /> Full-service digital agency</span>
          <span className="hidden md:inline">Marketing — Creative — Growth</span>
          <span>Scale Smarter</span>
        </div>

        <h1 aria-label="SCAELIFY" className="mt-6 flex justify-between overflow-hidden display-1">
          {word.map((l, i) => (<span key={i} aria-hidden className="hero-letter">{l}</span>))}
        </h1>

        <div className="mt-6 grid gap-8 pb-10 md:mt-8 md:grid-cols-12 md:items-end">
          <p data-hero-fade className="max-w-md text-base leading-relaxed text-paper/65 md:col-span-5 md:text-lg">
            We create premium digital experiences that express brand stories through creative content, performance marketing and strategic thinking.
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-4 md:col-span-7 md:justify-end">
            <a href="#work" className="btn-sweep inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink btn-sweep-dark">
              See the work <ArrowDown size={15} />
            </a>
            <a href="#contact" className="btn-sweep inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em]">
              Start a project <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* cinematic brand reel — real SCAELIFY print & identity footage */}
      <div className="relative mx-auto max-w-[1600px] px-5 pb-6 md:px-10">
        <figure data-clip className="relative overflow-hidden rounded-3xl">
          <video className="aspect-[4/3] w-full object-cover sm:aspect-video" autoPlay muted loop playsInline preload="metadata"
            poster="/assets/thumbnails/hero-poster.jpg" aria-label="SCAELIFY brand film — editorial print and identity system">
            <source src="/assets/videos/hero-reel.mp4" type="video/mp4" />
          </video>
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 md:p-8">
            <span className="eyebrow text-paper/85">The Brand Film — Print &amp; Identity</span>
            <span className="hidden items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-paper/70 sm:flex">
              Scroll <span className="scroll-line block h-8 w-px bg-paper/80" />
            </span>
          </figcaption>
        </figure>
      </div>

      {/* capabilities strip, Hobro-style */}
      <div className="relative mx-auto max-w-[1600px] px-5 pb-14 md:px-10">
        <a href="#contact" data-reveal className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 px-5 py-5 transition-colors hover:border-paper/40 md:px-8">
          <span className="display-3 !text-[clamp(1.3rem,3vw,2.4rem)]">Discover how we can help <span className="text-smoke">— request our capabilities deck</span></span>
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-ink transition-transform group-hover:scale-[1.03]">Get your copy <ArrowUpRight size={15} /></span>
        </a>
      </div>
    </section>
  );
}

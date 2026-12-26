const badges = ["STRATEGY.", "BRANDING.", "DESIGN.", "CONTENT.", "MARKETING.", "GROWTH.","DIGITAL.","IMPACT.","PRECISION.","POSITIONING","PERFORMANCE."];

export default function Intro() {
  return (
    <section className="band bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <p data-reveal className="eyebrow text-ink/65">Who we are</p>
        <h2 data-reveal className="mt-6 max-w-6xl text-[clamp(1.9rem,4.6vw,4.3rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
          We bring brands to life through thoughtful strategy, distinctive design and impactful marketing.
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p data-reveal className="max-w-xl text-base leading-relaxed text-ink/65 md:col-span-6 md:text-lg">
            SCAELIFY is a creative and digital marketing agency focused on building brands and driving business growth. From brand identity and creative direction to digital strategy and performance marketing, we bring every element together to create a stronger market presence.
          </p>
          <div data-reveal className="flex flex-wrap content-start gap-2.5 md:col-span-6" aria-label="Principles">
            {badges.map((b, i) => (
              <span key={b} style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }} className="rounded-full border border-ink/25 px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-all hover:rotate-0 hover:bg-ink hover:text-paper">{b}</span>
            ))}
          </div>
        </div>

      </div>

      {/* marquee */}
      <div className="overflow-hidden border-y border-ink/12 py-8" aria-hidden="true">
  <div className="animate-marquee flex w-max whitespace-nowrap">
    {[0, 1].map((n) => (
      <span
        key={n}
        className="pr-8 text-[72px] font-bold uppercase tracking-tight leading-none"
      >
        Branding  ✦  Performance Marketing  ✦  Digital Marketing  ✦  Creative & Content  ✦  SEO & Growth Strategy  ✦  Web Design & Development  ✦ &nbsp;
      </span>
    ))}
  </div>
</div>
    </section>
  );
}

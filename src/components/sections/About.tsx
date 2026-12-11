import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <p data-reveal className="eyebrow text-ink/50">Core Vision — About SCAELIFY</p>
        <h2 data-reveal className="mt-6 max-w-5xl text-[clamp(2rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.02em]">
          Our core identity: a team fueled by curiosity and vision.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-base leading-relaxed text-ink/70 lg:col-span-6 lg:text-lg">
            <p data-reveal>
              At SCAELIFY, our passion lies in crafting fresh digital presences that help brands stand out in today’s dynamic digital landscape. Building compelling brand narratives and growth-focused campaigns is not just what we do — it’s what we love.
            </p>
            <p data-reveal>
              We think of ourselves as a creative growth partner, not a vendor. Strategy, content and performance sit at one table — so the work looks premium and performs like it.
            </p>
            <p data-reveal>
              Our approach goes beyond the traditional client–agency relationship. We build collaborations that continue past a single campaign — helping brands transform, then keep scaling, smarter, by their side.
            </p>
            <p data-reveal className="font-semibold text-ink">Let’s challenge conventions and explore what’s next in digital.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <figure data-clip className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl">
              <Image src="/assets/images/brand-4.jpg" alt="SCAELIFY editorial print system on a table" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" data-parallax />
            </figure>
            <figure data-clip className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/assets/images/brand-1.jpg" alt="SCAELIFY — Scale Smarter newspaper spread" fill sizes="25vw" className="object-cover" />
            </figure>
            <figure data-clip className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/assets/images/brand-5.jpg" alt="The SCAELIFY S mark on a tablet" fill sizes="25vw" className="object-cover" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

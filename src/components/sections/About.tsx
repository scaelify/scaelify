
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">

          {/* LEFT SIDE - ABOUT CONTENT */}
          <div className="lg:col-span-6">

            <p data-reveal className="eyebrow text-ink/50">
              A LITTLE ABOUT US
            </p>

            <h2
              data-reveal
              className="mt-6 max-w-2xl text-[clamp(2rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.02em]"
            >
              Good thinking.
              <br />
              Distinctive creativity.
            </h2>

            <div className="mt-8 max-w-xl space-y-5 text-sm leading-relaxed text-ink/70 md:text-base">

              <p data-reveal>
                SCAELIFY is a creative and digital marketing agency working
                across branding, design, content and performance. We bring
                every discipline together to create cohesive brand experiences.
              </p>

              <p data-reveal>
                Our approach is rooted in thoughtful strategy, considered
                design and purposeful execution. Every project is an
                opportunity to create something relevant, distinctive
                and lasting.
              </p>

              <p data-reveal>
                More than a service provider, we aim to be a long-term
                creative and strategic partner involved in the process,
                invested in the details and committed to moving brands forward.
              </p>

              <p data-reveal className="font-semibold text-ink">
                We believe in doing meaningful work, with people who think
                beyond the expected.
              </p>

            </div>
          </div>

          {/* RIGHT SIDE - IMAGE GRID */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-6 lg:gap-4">

            {/* LARGE TOP IMAGE */}
            <figure
              data-clip
              className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-xl"
            >
              <Image
                src="/assets/images/brand-4.jpg"
                alt="SCAELIFY editorial print system on a table"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                data-parallax
              />
            </figure>

            {/* BOTTOM LEFT IMAGE */}
            <figure
              data-clip
              className="relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src="/assets/images/brand-1.jpg"
                alt="SCAELIFY Scale Smarter newspaper spread"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </figure>

            {/* BOTTOM RIGHT IMAGE */}
            <figure
              data-clip
              className="relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src="/assets/images/brand-5.jpg"
                alt="SCAELIFY S mark on a tablet"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </figure>

          </div>

        </div>
      </div>
    </section>
  );
}

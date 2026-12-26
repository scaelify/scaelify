import type { Metadata } from "next";
import Image from "next/image";
import ApproachPanels from "@/components/about/ApproachPanels";
import ProcessSteps from "@/components/about/ProcessSteps";
import Band from "@/components/ui/Band";
import CallToAction from "@/components/ui/CallToAction";
import PageHero from "@/components/ui/PageHero";
import ScrubWords from "@/components/ui/ScrubWords";
import { positioning, principles, statement } from "@/data/about";
import { focusAreas } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About: A Strategy-Led Creative Agency in Ahmedabad",
  description: "SCAELIFY is a creative and digital growth agency in Ahmedabad, India. How we think, how we work, and what we believe makes brands worth remembering.",
  path: "/about",
  image: "/assets/images/brand-2.jpg",
});

const HEADING = "display-3 !text-[clamp(2.1rem,5.4vw,5rem)] !leading-[1.0]";

export default function AboutPage() {
  return (
    <>
      <PageHero
        lines={["Half strategy.", "Half studio."]}
        intro="SCAELIFY is a creative and digital marketing agency in Ahmedabad. We think about brands the way a strategist would and make them the way a designer would, usually in the same meeting."
      />

      <Band tone="paper">
        <ScrubWords text={statement} className="max-w-[88rem] text-[clamp(1.7rem,4.5vw,4.4rem)] font-semibold leading-[1.1] tracking-[-0.025em]" />
      </Band>

      {/* Who we are */}
      <Band tone="paper" space="none" className="pb-20 md:pb-32" aria-labelledby="who">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <figure data-clip className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-5">
            <Image src="/assets/images/brand-4.jpg" alt="SCAELIFY newspaper spread on a wooden table" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </figure>
          <div className="flex flex-col lg:col-span-7">
            <h2 id="who" data-reveal className={HEADING}>Who we are</h2>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink/80 md:mt-10 md:text-xl md:leading-relaxed">
              <p data-reveal>We work across branding, design, content, web and performance marketing. Those jobs often sit in separate companies. We think a brand gets stronger when the people doing them can talk to one another.</p>
              <p data-reveal>So the strategist hears the client brief at the same time as the designer. The editor knows what the ad has to achieve. The developer sees the identity while it’s still being drawn. Less gets lost, and what comes out feels like one brand.</p>
              <p data-reveal className="font-semibold text-ink">We do meaningful work with people who think beyond the expected.</p>
            </div>
            <figure data-clip className="relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl lg:mt-auto">
              <Image src="/assets/images/brand-5.jpg" alt="The SCAELIFY S mark glowing on a tablet" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            </figure>
          </div>
        </div>
      </Band>

      {/* Philosophy */}
      <Band aria-labelledby="beliefs">
        <h2 id="beliefs" data-reveal className={HEADING}>What we believe</h2>
        <ul className="mt-12 border-t border-white/15 md:mt-16">
          {principles.map((item) => (
            <li key={item.title} data-reveal data-swirl className="grid gap-3 border-b border-white/15 py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-11">
              <h3 className="text-[clamp(1.6rem,3.6vw,3.3rem)] font-bold leading-[1.02] tracking-[-0.025em] md:col-span-7">{item.title}</h3>
              <p className="max-w-md text-base leading-relaxed text-paper/75 md:col-span-5 md:text-lg">{item.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* Strategy / creativity / execution */}
      <Band space="none" className="pb-20 md:pb-32" aria-labelledby="approach">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="approach" data-reveal className={HEADING}>Three parts,<br />one approach</h2>
          <p data-reveal className="max-w-sm text-base leading-relaxed text-paper/75">Take one away and the other two stop working. Open each to see what it covers.</p>
        </div>
        <ApproachPanels />
      </Band>

      {/* Process */}
      <Band tone="paper" aria-labelledby="process">
        <ProcessSteps headingClass={HEADING} />
      </Band>

      {/* Industries */}
      <Band aria-labelledby="industries">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="industries" data-reveal className="text-2xl font-bold tracking-tight md:text-3xl">Industries we serve</h2>
            <p data-reveal className="mt-4 max-w-xs text-base leading-relaxed text-paper/75">Different customers, different habits, the same need to be remembered.</p>
          </div>
          <ul data-reveal className="industries lg:col-span-8">
            {focusAreas.map((area) => <li key={area.label} data-swirl>{area.label.toLowerCase()}</li>)}
          </ul>
        </div>
      </Band>

      {/* Positioning */}
      <Band tone="paper" aria-labelledby="position">
        <h2 id="position" data-reveal className="max-w-xl text-2xl font-bold tracking-tight md:text-3xl">If we had one sentence to explain ourselves, it would be this.</h2>
        <p className="mt-10 text-[clamp(1.75rem,5.6vw,5.4rem)] font-bold leading-[1.12] tracking-[-0.03em] md:mt-14">
          {positioning.map(({ lead, fill }) => (
            <span key={lead} data-reveal className="block"><span className="text-ink/60">{lead} </span><span className="filled">{fill}</span></span>
          ))}
        </p>
      </Band>

      <CallToAction
        title={<>Think we’d<br />get along?</>}
        text="Tell us about your brand. If we’re not the right people for it, we’ll say so."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "Join the team", href: "/careers" }}
      />
    </>
  );
}

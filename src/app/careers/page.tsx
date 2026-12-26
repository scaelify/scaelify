import type { Metadata } from "next";
import Image from "next/image";
import ApplicationForm from "@/components/careers/ApplicationForm";
import { ApplicationProvider } from "@/components/careers/ApplicationContext";
import CultureNotes from "@/components/careers/CultureNotes";
import JobCard from "@/components/careers/JobCard";
import OpenApplicationButton from "@/components/careers/OpenApplicationButton";
import SignName from "@/components/careers/SignName";
import Band from "@/components/ui/Band";
import PageHero from "@/components/ui/PageHero";
import { openPositions } from "@/data/careers";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Careers: Design, Web, Social and Marketing Roles in Ahmedabad",
  description: "Join SCAELIFY in Ahmedabad. Roles in frontend development, graphic design, social media, performance marketing and video editing, for people with 0–2 years of experience.",
  path: "/careers",
  image: "/assets/images/studio-table.jpg",
});

const HEADING = "display-3 !text-[clamp(2.1rem,5.4vw,5rem)] !leading-[1.0]";

export default function CareersPage() {
  const hiring = openPositions.length > 0;

  return (
    <ApplicationProvider>
      <PageHero
        lines={["Put your", "name on it."]}
        intro="We’re looking for people early in their careers who care how things turn out. You’ll work on real brands, with your name attached to what you make."
      >
        <SignName />
      </PageHero>

      <Band space="none">
        <figure data-clip className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image src="/assets/images/studio-table.jpg" alt="A long worktable covered in sketches, lit by one amber lamp" fill sizes="(max-width: 1600px) 100vw, 1520px" className="object-cover" />
        </figure>
      </Band>

      <Band aria-labelledby="culture">
        <h2 id="culture" data-reveal className={HEADING}>Working at SCAELIFY</h2>
        <CultureNotes />
      </Band>

      <Band tone="paper" id="roles" aria-labelledby="roles-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="roles-title" data-reveal className="display-2">{hiring ? "Open roles" : "No open roles"}</h2>
          <p data-reveal className="max-w-sm text-base leading-relaxed text-ink/75">
            {hiring ? "All based in Ahmedabad and open to people with 0–2 years of experience." : "Nothing listed right now. We still read every open application, so send one below."}
          </p>
        </div>
        {hiring && (
          <ul className="mt-12 border-t border-ink/25 md:mt-16">
            {openPositions.map((position) => <JobCard key={position.id} position={position} />)}
          </ul>
        )}
      </Band>

      <Band aria-labelledby="open-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="open-title" data-reveal className={`${HEADING} lg:col-span-7`}>Don’t see your role? Make the case for it.</h2>
          <div data-reveal className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-paper/75 md:text-lg">If you’re good at something we should be doing, we’d like to know. Send an open application with a link to your work and a few lines on where you’d fit.</p>
            <OpenApplicationButton />
          </div>
        </div>
      </Band>

      <Band tone="paper" id="apply" aria-labelledby="apply-title">
        <ApplicationForm />
      </Band>
    </ApplicationProvider>
  );
}

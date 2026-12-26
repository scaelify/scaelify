import type { Metadata } from "next";
import CallToAction from "@/components/ui/CallToAction";
import PageHero from "@/components/ui/PageHero";
import WorkGrid from "@/components/work/WorkGrid";
import { work } from "@/data/work";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work: Brand Identity, Film and Digital",
  description: "Brand systems, short films and digital work by SCAELIFY, a creative and digital growth agency in Ahmedabad, India.",
  path: "/work",
  image: "/assets/images/brand-2.jpg",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        lines={["Made to be", "noticed."]}
        intro="Our own brand, plus short films we made to test an idea. The films are studio concepts, not client commissions, and each one is labelled that way."
      />
      <WorkGrid items={work} />
      <CallToAction
        tone="paper"
        title={<>Yours could<br />be next.</>}
        text="Have a launch, a rebrand or half an idea? Bring it as it is."
        primary={{ label: "Start a project", href: "/contact" }}
        secondary={{ label: "What we do", href: "/services" }}
      />
    </>
  );
}

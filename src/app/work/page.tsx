import type { Metadata } from "next";
import CallToAction from "@/components/ui/CallToAction";
import PageHero from "@/components/ui/PageHero";
import WorkGrid from "@/components/work/WorkGrid";
import { work } from "@/data/work";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Selected Work",
  description: "Selected client projects by SCAELIFY, a creative and digital growth agency in Ahmedabad, India.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        lines={["Made to be", "noticed."]}
        intro="A selection of projects created for brands across different industries."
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

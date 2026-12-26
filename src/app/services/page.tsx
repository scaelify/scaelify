import type { Metadata } from "next";
import ServiceChapter from "@/components/services/ServiceChapter";
import ServiceIndex from "@/components/services/ServiceIndex";
import CallToAction from "@/components/ui/CallToAction";
import PageHero from "@/components/ui/PageHero";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services: Brand Strategy, Creative, Marketing, Web & SEO",
  description: "Brand strategy, branding and creative, digital marketing, web design and development, SEO and growth. Five connected services from SCAELIFY in Ahmedabad, India.",
  path: "/services",
  image: "/assets/images/studio-cards.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        lines={["One team.", "Five ways", "to grow."]}
        intro="Hire us for one of these or for all five. They were built to work together, so the strategy shows up in the design, the design shows up in the ads, and the numbers find their way back to the strategy."
      >
        <ServiceIndex services={services} />
      </PageHero>

      {services.map((service, i) => (
        <ServiceChapter key={service.slug} service={service} tone={i % 2 ? "ink" : "paper"} flip={i % 2 === 1} />
      ))}

      <CallToAction
        title={<>Not sure where<br />to start?</>}
        text="Most people aren’t. Tell us what’s going on with the brand and we’ll suggest a first step."
        primary={{ label: "Start a project", href: "/contact" }}
        secondary={{ label: "See the work", href: "/work" }}
      />
    </>
  );
}

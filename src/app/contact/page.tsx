import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ProjectForm from "@/components/contact/ProjectForm";
import Band from "@/components/ui/Band";
import PageHero from "@/components/ui/PageHero";
import { location } from "@/data/contact";
import { site } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Start a Project",
  description: "Tell SCAELIFY about your brand, campaign or website. Based in Ahmedabad, India, working on strategy, branding, marketing, web and SEO.",
  path: "/contact",
});

const next = [
  ["We read it.", "Every enquiry gets a proper look before we reply."],
  ["We talk.", "A short call to understand the problem before we suggest anything."],
  ["You get a plan.", "What we’d do, in what order, and what it would cost."],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        lines={["Tell us", "what’s next."]}
        intro="A new brand, a tired website, a launch with a date already on it. Give us the outline and we’ll take it from there."
      />

      <Band tone="paper" aria-label="Project enquiry">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:order-2 lg:col-span-8"><ProjectForm /></div>
          <aside className="lg:col-span-4" aria-label="Contact details">
            <div className="space-y-10 lg:sticky lg:top-32">
              {site.contactEmail && (
                <div><h2 className="text-sm font-semibold text-ink/70">Email</h2><a href={`mailto:${site.contactEmail}`} className="u-link mt-1 inline-block break-all text-xl font-bold tracking-tight">{site.contactEmail}</a></div>
              )}
              <div><h2 className="text-sm font-semibold text-ink/70">Studio</h2><p className="mt-1 text-xl font-bold tracking-tight">{location.city}, {location.country}</p></div>
              <div>
                <h2 className="text-sm font-semibold text-ink/70">Follow or message us</h2>
                <ul className="mt-2 space-y-1">
                  {site.socials.map((social) => (
                    <li key={social.label}><a href={social.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 py-1 text-xl font-bold tracking-tight">{social.label} <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a></li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Band>

      <Band aria-labelledby="after">
        <h2 id="after" data-reveal className="text-2xl font-bold tracking-tight md:text-3xl">What happens after you press send</h2>
        <ol className="mt-10 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          {next.map(([title, text], i) => (
            <li key={title} data-reveal data-delay={i * 0.1}>
              <p className="text-[clamp(1.9rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.03em]">{title}</p>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-paper/75 md:text-lg">{text}</p>
            </li>
          ))}
        </ol>
      </Band>
    </>
  );
}

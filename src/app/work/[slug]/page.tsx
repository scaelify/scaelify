import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import FilmPlayer from "@/components/media/FilmPlayer";
import Band from "@/components/ui/Band";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import NextProject from "@/components/work/NextProject";
import StillGallery from "@/components/work/StillGallery";
import { services } from "@/data/services";
import { coverOf, getNextWork, getWork, work } from "@/data/work";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => work.map((item) => ({ slug: item.id }));

export function generateMetadata({ params }: Props): Metadata {
  const item = getWork(params.slug);
  if (!item) return {};
  return pageMetadata({ title: `${item.title}: ${item.status}`, description: item.description, path: `/work/${item.id}`, image: coverOf(item) });
}

export default function ProjectPage({ params }: Props) {
  const item = getWork(params.slug);
  if (!item) notFound();

  const portrait = item.kind === "video";
  const related = services.filter((service) => item.services.includes(service.slug));
  const facts = [["Type", item.status], ["Format", item.format], ["Category", item.category], ["Disciplines", item.disciplines.join(", ")]];

  const story = (
    <div className="max-w-2xl space-y-12 md:space-y-16">
      {([["The idea", item.idea], ["The craft", item.craft], ["The use", item.use]] as const).map(([title, text]) => (
        <section key={title} data-reveal>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80 md:text-xl md:leading-relaxed">{text}</p>
        </section>
      ))}
      <section data-reveal>
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Related services</h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {related.map((service) => (
            <li key={service.slug}><Link href={`/services#${service.slug}`} className="choice inline-flex items-center gap-1.5">{service.title} <ArrowUpRight size={15} /></Link></li>
          ))}
        </ul>
      </section>
    </div>
  );

  return (
    <article>
      <header className="band bg-ink">
        <Container className="pb-14 pt-28 md:pb-20 md:pt-36">
          <Link href="/work" className="fade-up inline-flex items-center gap-2 py-2 text-sm font-semibold text-paper/75 hover:text-paper"><ArrowLeft size={16} /> All work</Link>
          <h1 className="display-page mt-6 !text-[clamp(2.5rem,8.4vw,8.5rem)]">
            {item.title.split(" — ").map((line, i) => <span key={line} className="rise" style={{ "--i": i } as React.CSSProperties}><span>{line}</span></span>)}
          </h1>
          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12">
            <p className="fade-up max-w-xl text-2xl font-semibold leading-snug tracking-tight md:text-3xl lg:col-span-6">{item.headline}</p>
            <dl className="fade-up grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-6" style={{ "--i": 1 } as React.CSSProperties}>
              {facts.map(([term, value]) => (
                <div key={term} className="border-t border-white/20 pt-3"><dt className="text-sm text-paper/70">{term}</dt><dd className="mt-1 font-semibold">{value}</dd></div>
              ))}
            </dl>
          </div>
        </Container>
      </header>

      <Band tone="paper">
        {portrait ? (
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-24"><FilmPlayer src={item.src} poster={item.poster!} title={item.title} className="mx-auto aspect-[9/16] max-h-[calc(100svh-7rem)] max-w-full rounded-3xl" /></div>
            </div>
            <div className="lg:col-span-6 lg:py-[12vh]">{story}</div>
          </div>
        ) : (
          <>
            <figure data-clip className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[16/9]">
              <Image src={coverOf(item)} alt={item.stills[0].alt} fill priority sizes="(max-width: 1600px) 100vw, 1520px" className="object-cover" />
            </figure>
            <div className="mt-16 lg:ml-[33.333%] md:mt-24">{story}</div>
          </>
        )}
      </Band>

      <StillGallery stills={portrait ? item.stills : item.stills.slice(1)} title={item.title} />
      <NextProject item={getNextWork(item.id)} />
      <CallToAction
        title={<>Got something<br />in mind?</>}
        text="We’re happy to talk while it’s still a rough idea."
        primary={{ label: "Start a project", href: "/contact" }}
      />
    </article>
  );
}

import type { Service } from "@/data/services";
import Band, { type Tone } from "@/components/ui/Band";
import ServiceCards from "./ServiceCards";
import ServiceVisual from "./ServiceVisual";

/** One discipline: title, argument, an interactive demonstration and its expandable cards. */
export default function ServiceChapter({ service, tone, flip }: { service: Service; tone: Tone; flip: boolean }) {
  return (
    <Band id={service.slug} tone={tone} aria-labelledby={`${service.slug}-title`}>
      <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
        <p data-reveal className="text-2xl font-bold tabular-nums opacity-60 md:text-4xl lg:col-span-1">{service.n}</p>
        <h2 data-reveal id={`${service.slug}-title`} className="display-2 !text-[clamp(2.35rem,8vw,7.5rem)] lg:col-span-11">{service.title}</h2>
      </div>
      <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-x-16">
        <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <div data-reveal className="lg:sticky lg:top-28"><ServiceVisual name={service.visual} /></div>
        </div>
        <div className="lg:col-span-6">
          <h3 data-reveal className="display-3 max-w-2xl !text-[clamp(1.75rem,3.4vw,3.2rem)] !leading-[1.06]">{service.headline}</h3>
          <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed opacity-75 md:text-lg">{service.intro}</p>
          <ServiceCards service={service} tone={tone} />
        </div>
      </div>
    </Band>
  );
}

import { ArrowUpRight } from "lucide-react";
import Band, { type Tone } from "./Band";
import { ButtonLink } from "./Button";

type Action = { label: string; href: string };

/** Closing section shared by the inner pages. */
export default function CallToAction({ title, text, primary, secondary, tone = "ink" }:
  { title: React.ReactNode; text: string; primary: Action; secondary?: Action; tone?: Tone }) {
  return (
    <Band tone={tone}>
      <h2 data-reveal className="display-2">{title}</h2>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
        <p data-reveal className="max-w-md text-base leading-relaxed opacity-75 md:text-lg">{text}</p>
        <div data-reveal className="flex flex-wrap gap-4">
          <ButtonLink href={primary.href} on={tone}>{primary.label} <ArrowUpRight size={15} /></ButtonLink>
          {secondary && <ButtonLink href={secondary.href} on={tone} variant="outline">{secondary.label}</ButtonLink>}
        </div>
      </div>
    </Band>
  );
}

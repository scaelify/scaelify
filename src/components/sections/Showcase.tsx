import { focusAreas } from "@/data/content";

export default function Showcase() {
  return (
    <section className="border-t border-ink/10 bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-20 md:px-10 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal className="display-3">Where We<br />Create</h2>
          <p data-reveal className="max-w-sm text-sm leading-relaxed text-ink/55">
            Content themes running through the SCAELIFY studio library — the worlds we build creative for. (We only showcase real work; no borrowed logos.)
          </p>
        </div>
        <div className="mt-10 border-t border-ink/15">
          {focusAreas.map((a) => (
            <div key={a.label} data-reveal className="group flex cursor-default items-center justify-between border-b border-ink/15 py-5 transition-all hover:pl-3">
              <span className="text-2xl font-bold uppercase tracking-tight md:text-4xl">{a.label}</span>
              <span className="text-sm font-semibold text-ink/45">({a.count})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

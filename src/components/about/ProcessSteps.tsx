import { process } from "@/data/about";

/** The five steps in order, with a line that fills as you scroll. */
export default function ProcessSteps({ headingClass }: { headingClass: string }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <h2 id="process" data-reveal className={headingClass}>How a project runs</h2>
          <p data-reveal className="mt-6 max-w-sm text-base leading-relaxed text-ink/75 md:text-lg">Five steps, in this order. You’ll always know which one we’re on and what you’ll have at the end of it.</p>
        </div>
      </div>
      <div className="relative pl-8 md:pl-14 lg:col-span-7">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-ink/20" />
        <span data-progress aria-hidden="true" className="absolute -left-px inset-y-0 w-[3px] origin-top bg-[var(--amber)]" />
        <ol className="space-y-14 md:space-y-20">
          {process.map((step) => (
            <li key={step.n} data-reveal>
              <p className="text-sm font-semibold text-ink/65">{step.n}</p>
              <h3 className="mt-2 text-[clamp(1.9rem,4vw,3.6rem)] font-bold leading-none tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">{step.text}</p>
              <p className="mt-4 text-[15px]"><span className="text-ink/65">You get: </span><span className="font-semibold">{step.output}</span></p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

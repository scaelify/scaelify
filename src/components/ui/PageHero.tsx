import Container from "./Container";

type Props = {
  /** Each entry is one line of the headline. */
  lines: React.ReactNode[];
  intro?: React.ReactNode;
  /** Buttons or small controls beside the intro. */
  actions?: React.ReactNode;
  /** Anything that belongs to the hero but sits below the headline. */
  children?: React.ReactNode;
  className?: string;
};

/** Opening section for every page except the homepage. */
export default function PageHero({ lines, intro, actions, children, className = "" }: Props) {
  return (
    <section className={`band bg-ink ${className}`}>
      <Container className="pb-16 pt-32 md:pb-24 md:pt-44">
        <h1 className="display-page">
          {lines.map((line, i) => (
            <span key={i} className="rise" style={{ "--i": i } as React.CSSProperties}><span>{line}</span></span>
          ))}
        </h1>
        {(intro || actions) && (
          <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
            {intro && <p className="fade-up max-w-xl text-base leading-relaxed text-paper/75 md:col-span-6 md:text-lg">{intro}</p>}
            {actions && <div className="fade-up flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end">{actions}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

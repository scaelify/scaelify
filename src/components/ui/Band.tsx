import Container from "./Container";

const tones = { ink: "bg-ink text-paper", paper: "bg-paper text-ink" } as const;
const spacing = { default: "py-20 md:py-32", tight: "py-14 md:py-20", none: "" } as const;

export type Tone = keyof typeof tones;

/** Full-width page section. The interactive background runs between its colour and its content. */
export default function Band({ children, tone = "ink", space = "default", className = "", ...rest }:
  { children: React.ReactNode; tone?: Tone; space?: keyof typeof spacing } & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={`band ${tones[tone]} ${className}`} {...rest}>
      <Container className={spacing[space]}>{children}</Container>
    </section>
  );
}

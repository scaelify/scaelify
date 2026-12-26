import Link from "next/link";

const base = "btn-sweep inline-flex w-fit items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] disabled:opacity-60";

/* "on" is the tone of the section the button sits in. */
const styles = {
  ink: { solid: "bg-paper text-ink btn-sweep-dark", outline: "border border-paper/40" },
  paper: { solid: "bg-ink text-paper btn-sweep-light", outline: "border border-ink/40 btn-sweep-dark" },
} as const;

type Look = { on?: keyof typeof styles; variant?: "solid" | "outline"; className?: string; children: React.ReactNode };

export const buttonClass = ({ on = "ink", variant = "solid", className = "" }: Omit<Look, "children">) =>
  `${base} ${styles[on][variant]} ${className}`;

export function ButtonLink({ href, on, variant, className, children, ...rest }: Look & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return <Link href={href} className={buttonClass({ on, variant, className })} {...rest}>{children}</Link>;
}

export function Button({ on, variant, className, children, type = "button", ...rest }: Look & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass({ on, variant, className })} {...rest}>{children}</button>;
}

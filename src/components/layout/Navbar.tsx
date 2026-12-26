"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { isActivePath, nav } from "@/data/navigation";
import { useDialog } from "@/lib/useDialog";

const LOGO = { src: "/assets/logo/scaelify-logo-white.png", width: 1800, height: 426, sizes: "140px" };

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useDialog(open, menu, () => setOpen(false));

  // The panel is hidden by CSS on desktop widths, so close it when the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${scrolled ? "border-white/10 bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" aria-label="SCAELIFY — home" className="shrink-0">
            <Image {...LOGO} alt="SCAELIFY — Scale Smarter" priority className="h-7 w-auto md:h-8" />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Primary">
            {nav.map((n) => {
              const active = isActivePath(pathname, n.href);
              return (
                <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                  className={`u-link text-[13px] font-medium uppercase tracking-[0.18em] hover:text-paper ${active ? "active text-paper" : "text-paper/85"}`}>{n.label}</Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-sweep hidden items-center gap-1.5 rounded-full border border-paper/40 px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] sm:inline-flex">
              Let’s Talk <ArrowUpRight size={15} />
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 lg:hidden">
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* animated mobile menu */}
      <div ref={menu} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent
        className={`fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-ink duration-700 ease-[cubic-bezier(.76,0,.24,1)] lg:hidden ${open ? "visible transition-[clip-path] [clip-path:inset(0_0_0%_0)]" : "invisible transition-[clip-path,visibility] [clip-path:inset(0_0_100%_0)]"}`}>
        <div className="flex shrink-0 items-center justify-between px-5 py-4">
          <Image {...LOGO} alt="SCAELIFY" className="h-7 w-auto" />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/30"><X size={19} /></button>
        </div>
        <nav className="flex flex-1 flex-col px-6 pb-8 pt-4 md:pt-8" aria-label="Mobile">
          {nav.map((n, i) => {
            const active = isActivePath(pathname, n.href);
            return (
              <Link key={n.href} href={n.href} onClick={() => active && setOpen(false)} aria-current={active ? "page" : undefined}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={`flex items-center gap-4 border-b border-white/10 py-[clamp(.55rem,1.7svh,1rem)] text-[clamp(1.9rem,6.2svh,3rem)] font-bold uppercase leading-[1.1] tracking-tight transition-[transform,opacity] duration-500 ${active ? "text-paper" : "text-paper/75"} ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                <span className="text-xs text-smoke">0{i + 1}</span>{n.label}
                {active && <span aria-hidden="true" className="ml-auto h-2 w-2 rounded-full bg-[var(--amber)]" />}
              </Link>
            );
          })}
          <Link href="/contact" onClick={() => pathname === "/contact" && setOpen(false)} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
            Let’s Talk <ArrowUpRight size={16} />
          </Link>
          <p className="mt-auto pt-8 text-xs uppercase tracking-[0.3em] text-smoke">Scale Smarter — SCAELIFY</p>
        </nav>
      </div>
    </>
  );
}

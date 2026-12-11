"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open ]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-ink/85 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10">
          <a href="#home" aria-label="SCAELIFY — home" className="shrink-0">
            <Image src="/assets/logo/scaelify-logo-white.png" alt="SCAELIFY — Scale Smarter" width={1800} height={426} priority className="h-7 w-auto md:h-8" />
          </a>
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="u-link text-[13px] font-medium uppercase tracking-[0.18em] text-paper/85 hover:text-paper">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="btn-sweep hidden items-center gap-1.5 rounded-full border border-paper/40 px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] sm:inline-flex">
              Let’s Talk <ArrowUpRight size={15} />
            </a>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 lg:hidden">
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* animated mobile menu */}
      <div className={`fixed inset-0 z-[70] bg-ink transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)] lg:hidden ${open ? "[clip-path:inset(0_0_0%_0)]" : "[clip-path:inset(0_0_100%_0)] pointer-events-none"}`} aria-hidden={!open}>
        <div className="flex items-center justify-between px-5 py-4">
          <Image src="/assets/logo/scaelify-logo-white.png" alt="SCAELIFY" width={1800} height={426} className="h-7 w-auto" />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-paper/30"><X size={19} /></button>
        </div>
        <nav className="mt-8 flex flex-col px-6" aria-label="Mobile">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              className={`border-b border-white/10 py-4 text-5xl font-bold uppercase tracking-tight transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
              <span className="mr-4 align-middle text-xs text-smoke">0{i + 1}</span>{n.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-9 inline-flex w-fit items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
            Let’s Talk <ArrowUpRight size={16} />
          </a>
          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-smoke">Scale Smarter — SCAELIFY</p>
        </nav>
      </div>
    </>
  );
}

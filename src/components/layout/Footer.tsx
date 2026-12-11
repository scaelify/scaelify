import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { nav, site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image src="/assets/logo/scaelify-logo-white.png" alt="SCAELIFY — Scale Smarter" width={1800} height={426} className="h-10 w-auto" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-paper/60">
              An independent creative and digital growth agency. We bring strategy, branding and performance together to build distinctive brands and drive meaningful growth.
            </p>
          </div>
          <nav className="md:col-span-3" aria-label="Footer">
            <p className="eyebrow text-smoke">Menu</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (<li key={n.href}><a className="u-link text-lg font-medium" href={n.href}>{n.label}</a></li>))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="eyebrow text-smoke">Connect</p>
            <ul className="mt-5 space-y-3">
              {site.socials.map((s) => (
                <li key={s.label}><a className="group inline-flex items-center gap-1.5 text-lg font-medium" href={s.href} target="_blank" rel="noreferrer">{s.label}<ArrowUpRight size={16} className="text-smoke transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a></li>
              ))}
            </ul>
            <a href="#home" className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-paper hover:text-ink transition-colors">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>

        <div className="mt-16 select-none overflow-hidden" aria-hidden="true">
          <Image
            src="/assets/logo/scaelify-logo-white.png"
            alt=""
            width={1800}
            height={426}
            sizes="(max-width: 768px) 100vw, 1300px"
            className="mx-auto h-auto w-full max-w-[1300px] opacity-[0.13]"
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SCAELIFY. All rights reserved.</p>
          <p>Ahmedabad, India.</p>
        </div>
      </div>
    </footer>
  );
}

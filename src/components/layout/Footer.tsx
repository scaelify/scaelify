
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import { location } from "@/data/contact";
import { site } from "@/data/content";
import { nav } from "@/data/navigation";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="band border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-16 md:px-10 md:pt-24">

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-12 lg:col-span-4">

            {/* Main Logo */}
            <div className="relative flex h-12 w-[170px] items-center sm:w-[190px]">
              <Image
                src="/assets/logo/scaelify-logo-white.png"
                alt="SCAELIFY — Scale Smarter"
                fill
                priority
                sizes="190px"
                className="object-contain object-left"
              />
            </div>

            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-paper/60">
              An independent creative and digital growth agency. We bring
              strategy, branding and performance together to build distinctive
              brands and drive meaningful growth.
            </p>
          </div>

          {/* Menu */}
          <nav
            className="md:col-span-3 lg:col-span-2"
            aria-label="Footer"
          >
            <p className="eyebrow text-smoke">Menu</p>

            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    className="u-link inline-block text-lg font-medium"
                    href={n.href}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav
            className="col-span-2 row-start-3 md:col-span-5 md:row-start-auto lg:col-span-3"
            aria-label="Services"
          >
            <p className="eyebrow text-smoke">Services</p>

            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    className="u-link inline-block text-lg font-medium"
                    href={`/services#${s.slug}`}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="md:col-span-4 lg:col-span-3">
            <p className="eyebrow text-smoke">Connect</p>

            <ul className="mt-5 space-y-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    className="group inline-flex items-center gap-1.5 text-lg font-medium"
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {s.label}

                    <ArrowUpRight
                      size={16}
                      className="text-smoke transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <address className="mt-6 text-[15px] not-italic leading-relaxed text-paper/60">
              {site.contactEmail && (
                <a
                  className="u-link text-paper"
                  href={`mailto:${site.contactEmail}`}
                >
                  {site.contactEmail}
                </a>
              )}

              <span className="block">
                {location.city}, {location.country}
              </span>
            </address>

            {/* Back to Top */}
            <a
              href="#top"
              className="mt-7 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-paper hover:text-ink sm:px-5 sm:tracking-[0.16em]"
            >
              Back to top
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

        {/* Large Background Logo */}
        <div
          className="mt-16 select-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="relative mx-auto aspect-[1800/426] w-full max-w-[1300px]">
            <Image
              src="/assets/logo/scaelify-footer-logo.svg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 1300px"
              className="object-contain opacity-[0.63]"
            />
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} SCAELIFY. All rights reserved.
          </p>

          <p>
            {location.city}, {location.country}.
          </p>
        </div>

      </div>
    </footer>
  );
}

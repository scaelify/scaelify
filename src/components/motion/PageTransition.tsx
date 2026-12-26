"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { prefersReducedMotion, scrollToTarget } from "@/lib/scroll";
import { labelForPath } from "@/data/navigation";

/* ------------------------------------------------------------------ */
/*  Handles every internal link on the site:                           */
/*   - same page + #hash   → smooth scroll below the fixed header      */
/*   - another page        → a paper sheet rises with the page name,   */
/*                           the route changes behind it, it lifts off */
/* ------------------------------------------------------------------ */

/** Never leave a visitor behind the sheet if a route is slow to arrive. */
const SAFETY_TIMEOUT = 5000;

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const sheet = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const travelling = useRef(false);
  const safety = useRef(0);

  const lift = () => {
    window.clearTimeout(safety.current);
    travelling.current = false;
    window.dispatchEvent(new Event("fluid:sweep"));
    gsap.timeline({ onComplete: () => { if (sheet.current) sheet.current.style.visibility = "hidden"; } })
      .to(label.current, { yPercent: -115, duration: 0.4, ease: "power3.in" })
      .to(sheet.current, { yPercent: -100, duration: 0.65, ease: "power4.inOut" }, "-=0.22");
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      if (url.pathname === window.location.pathname) {
        const id = decodeURIComponent(url.hash.slice(1));
        const target = id && id !== "top" ? document.getElementById(id) : null;
        if (id && id !== "top" && !target) return;
        event.preventDefault();
        scrollToTarget(target ?? 0);
        if (url.search !== window.location.search) router.push(url.pathname + url.search + url.hash, { scroll: false });
        else window.history.replaceState(null, "", url.pathname + url.search + (target ? url.hash : ""));
        if (target?.id === "main") target.focus({ preventScroll: true });
        return;
      }

      const href = url.pathname + url.search + url.hash;
      if (prefersReducedMotion() || !sheet.current) return;
      event.preventDefault();
      if (travelling.current) return;
      travelling.current = true;
      if (label.current) label.current.textContent = labelForPath(url.pathname);
      sheet.current.style.visibility = "visible";
      gsap.killTweensOf([sheet.current, label.current]);
      gsap.timeline({ onComplete: () => router.push(href, { scroll: false }) })
        .fromTo(sheet.current, { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: "power4.inOut" })
        .fromTo(label.current, { yPercent: 115 }, { yPercent: 0, duration: 0.45, ease: "power3.out" }, "-=0.2");
      safety.current = window.setTimeout(() => { if (travelling.current) lift(); }, SAFETY_TIMEOUT);
    };

    // Capture phase: runs before next/link, which then sees the event as handled.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useIsomorphicLayoutEffect(() => {
    if (!travelling.current) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    scrollToTarget(target ?? 0, { immediate: true });
    requestAnimationFrame(lift);
  }, [pathname]);

  return (
    <div ref={sheet} className="page-sheet" aria-hidden="true">
      <span className="overflow-hidden"><span ref={label} className="display-1 block" /></span>
    </div>
  );
}

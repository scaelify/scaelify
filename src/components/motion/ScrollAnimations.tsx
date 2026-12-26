"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { prefersReducedMotion } from "@/lib/scroll";

/* ------------------------------------------------------------------ */
/*  Declarative page animation. Mark up elements with:                 */
/*    .hero-letter       letters rise into the page title              */
/*    data-hero-fade     fades in after the title                      */
/*    data-reveal        rises in when scrolled into view              */
/*    data-clip          media opens up as it scrolls in               */
/*    data-parallax      image drifts inside its frame                 */
/*    data-words         text lights up word by word while scrolling   */
/*    data-progress      element scales from 0 to 1 along its parent   */
/*  Everything is rebuilt on each route and reverted on exit.          */
/* ------------------------------------------------------------------ */

export default function ScrollAnimations() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
    const context = gsap.context(() => {
      if (document.querySelector(".hero-letter")) {
        gsap.fromTo(".hero-letter", { yPercent: 115, rotate: 4 }, {
          yPercent: 0, rotate: 0, duration: 1.15, ease: "power4.out", stagger: 0.045, delay: 0.15,
        });
      }
      if (document.querySelector("[data-hero-fade]")) {
        gsap.fromTo("[data-hero-fade]", { y: 26, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7,
        });
      }

      all("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      all("[data-clip]").forEach((el) => {
        const round = getComputedStyle(el).borderTopLeftRadius;
        gsap.fromTo(el, { clipPath: `inset(12% 4% 12% 4% round ${round})`, scale: 0.985 }, {
          clipPath: `inset(0% 0% 0% 0% round ${round})`, scale: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true },
        });
      });

      all("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      all("[data-words]").forEach((el) => {
        gsap.fromTo(el.querySelectorAll("[data-word]"), { opacity: 0.16 }, {
          opacity: 1, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: true },
        });
      });

      all("[data-progress]").forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 62%", end: "bottom 62%", scrub: true },
        });
      });
    });

    // Fonts can change line breaks after first paint; keep trigger points honest.
    let live = true;
    document.fonts?.ready.then(() => { if (live) ScrollTrigger.refresh(); });

    return () => { live = false; context.revert(); };
  }, [pathname]);

  return null;
}

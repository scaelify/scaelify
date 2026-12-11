"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/** Global smooth-scroll + scroll-triggered reveals. Respects reduced motion. */
export default function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | null = null;
    let raf = 0;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    const ctx = gsap.context(() => {
      if (reduced) return;
      // hero letters rise in
      gsap.fromTo(".hero-letter",
        { yPercent: 115, rotate: 4 },
        { yPercent: 0, rotate: 0, duration: 1.15, ease: "power4.out", stagger: 0.045, delay: 0.15 });
      gsap.fromTo("[data-hero-fade]",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7 });

      // generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.05, ease: "power3.out",
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      // media clip reveal
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 4% 12% 4% round 24px)", scale: 0.985 }, {
          clipPath: "inset(0% 0% 0% 0% round 24px)", scale: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true },
        });
      });
      // gentle parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";

export default function HeroAutoScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.location.hash && window.location.hash !== "#home") return;

    const video = document.querySelector<HTMLElement>("[data-hero-video]");
    if (!video) return;

    let timer = 0;
    let cancelled = false;
    let scrollScheduled = false;
    let preloaderObserver: MutationObserver | undefined;
    const scheduleScroll = () => {
      if (scrollScheduled || cancelled) return;
      scrollScheduled = true;
      timer = window.setTimeout(() => {
        if (!cancelled && window.scrollY <= 40) {
          video.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 3000);
    };
    const cancelScroll = () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        cancelScroll();
      }
    };

    const preloader = document.querySelector(".preloader");
    const onPreloaderFade = (event: Event) => {
      if (!(event instanceof TransitionEvent) || event.propertyName !== "opacity") return;
      preloader?.removeEventListener("transitionend", onPreloaderFade);
      scheduleScroll();
    };

    if (preloader && !preloader.classList.contains("preloader--hidden")) {
      preloader.addEventListener("transitionend", onPreloaderFade);
      preloaderObserver = new MutationObserver(() => {
        if (!document.querySelector(".preloader")) {
          preloaderObserver?.disconnect();
          scheduleScroll();
        }
      });
      preloaderObserver.observe(document.body, { childList: true, subtree: true });
    } else {
      scheduleScroll();
    }

    window.addEventListener("wheel", cancelScroll, { passive: true });
    window.addEventListener("touchstart", cancelScroll, { passive: true });
    window.addEventListener("pointerdown", cancelScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      preloader?.removeEventListener("transitionend", onPreloaderFade);
      preloaderObserver?.disconnect();
      window.removeEventListener("wheel", cancelScroll);
      window.removeEventListener("touchstart", cancelScroll);
      window.removeEventListener("pointerdown", cancelScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}

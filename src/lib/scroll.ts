import type Lenis from "lenis";

/* One place to reach the page's smooth-scroll instance (if there is one). */

let instance: Lenis | null = null;

/** Height of the fixed header. Lenis reads the same value from scroll-padding-top in globals.css. */
const HEADER_HEIGHT = 72;

export const registerLenis = (lenis: Lenis | null) => { instance = lenis; };

/** Scrolls to an element (below the fixed header) or to a position. */
export function scrollToTarget(target: HTMLElement | number, { immediate = false }: { immediate?: boolean } = {}) {
  if (instance) {
    instance.resize();
    instance.scrollTo(target, { immediate, force: true });
    return;
  }
  const top = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

/** Freezes the page behind menus and dialogs. */
export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle("scroll-locked", locked);
  if (locked) instance?.stop();
  else instance?.start();
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

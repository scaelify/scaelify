"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * Video laid over a poster image. Plays while its [data-preview] ancestor is
 * hovered or focused; on touch devices it plays when it reaches mid-screen.
 */
export default function PreviewVideo({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const host = video?.closest<HTMLElement>("[data-preview]");
    if (!video || !host || prefersReducedMotion()) return;

    const play = () => { video.play().then(() => setActive(true)).catch(() => {}); };
    const stop = () => { video.pause(); setActive(false); };

    if (window.matchMedia("(hover: none)").matches) {
      const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()), { rootMargin: "-32% 0px -32% 0px" });
      observer.observe(video);
      return () => observer.disconnect();
    }

    host.addEventListener("pointerenter", play);
    host.addEventListener("pointerleave", stop);
    host.addEventListener("focusin", play);
    host.addEventListener("focusout", stop);
    return () => {
      host.removeEventListener("pointerenter", play);
      host.removeEventListener("pointerleave", stop);
      host.removeEventListener("focusin", play);
      host.removeEventListener("focusout", stop);
    };
  }, []);

  return (
    <video ref={ref} muted loop playsInline disableRemotePlayback preload="none" aria-hidden="true"
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"} ${className}`}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

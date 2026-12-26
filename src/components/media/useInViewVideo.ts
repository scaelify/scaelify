"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/scroll";

/** Plays a muted video while it is on screen and pauses it when it leaves.
    A manual pause sticks until the visitor presses play again. */
export function useInViewVideo({ threshold = 0.25 } = {}) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    held.current = prefersReducedMotion();
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !held.current) video.play().catch(() => {});
      else if (!entry.isIntersecting) video.pause();
    }, { threshold });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [threshold]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    held.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return { ref, playing, toggle };
}

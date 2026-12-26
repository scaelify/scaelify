"use client";

import { Pause, Play } from "lucide-react";
import { useInViewVideo } from "./useInViewVideo";

/** Muted film with a visible play/pause control. */
export default function FilmPlayer({ src, poster, title, className = "", fit = "cover" }: { src: string; poster: string; title: string; className?: string; fit?: "cover" | "contain" }) {
  const { ref, playing, toggle } = useInViewVideo();
  return (
    <div className={`relative overflow-hidden bg-coal ${className}`}>
      <video ref={ref} className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`} muted loop playsInline disableRemotePlayback preload="none" poster={poster} aria-label={title}>
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        className="absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-paper/40 bg-ink/60 text-paper backdrop-blur transition-colors hover:bg-paper hover:text-ink">
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </div>
  );
}

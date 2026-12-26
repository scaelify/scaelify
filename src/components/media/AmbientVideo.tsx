"use client";

import { useInViewVideo } from "./useInViewVideo";

/** Silent looping film that only downloads and plays while on screen. */
export default function AmbientVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const { ref } = useInViewVideo();
  return (
    <video ref={ref} className={className} muted loop playsInline disableRemotePlayback preload="none" poster={poster} aria-label={label}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

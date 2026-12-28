
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Band from "@/components/ui/Band";
import type { Still } from "@/data/work";

export default function StillGallery({
  stills,
  title,
}: {
  stills: Still[];
  title: string;
}) {
  const galleryStills = stills.filter(
    (still) => still.src.trim().length > 0
  );

  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  const [reduced, setReduced] = useState(false);

  // Detect reduced motion preference.
  useEffect(() => {
    const query = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReduced(query.matches);

    update();

    query.addEventListener("change", update);

    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  // Desktop horizontal scroll.
  useEffect(() => {
    if (reduced) return;

    const runway = runwayRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!runway || !viewport || !track) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    let frame = 0;
    let queued = false;

    const update = () => {
      queued = false;

      // Only activate horizontal scrolling on desktop.
      if (!desktopQuery.matches) {
        runway.style.height = "auto";
        track.style.transform = "translate3d(0, 0, 0)";

        if (barRef.current) {
          barRef.current.style.transform = "scaleX(0)";
        }

        return;
      }

      const viewportWidth = viewport.clientWidth;
      const viewportHeight = viewport.clientHeight;

      // Total horizontal distance required.
      const distance = Math.max(
        0,
        track.scrollWidth - viewportWidth
      );

      // Runway height controls the vertical scroll duration.
      runway.style.height = `${viewportHeight + distance}px`;

      const travel = distance;

      const rect = runway.getBoundingClientRect();

      const progress =
        travel > 0
          ? Math.min(
              1,
              Math.max(0, -rect.top / travel)
            )
          : 0;

      // Move images horizontally.
      track.style.transform = `translate3d(${
        -progress * distance
      }px, 0, 0)`;

      // Progress indicator.
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      // Hide scroll hint as the gallery progresses.
      if (hintRef.current) {
        hintRef.current.style.opacity = String(
          Math.max(0, 1 - progress * 6)
        );
      }
    };

    const queueUpdate = () => {
      if (!queued) {
        queued = true;
        frame = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", queueUpdate, {
      passive: true,
    });

    window.addEventListener("resize", queueUpdate);
    window.addEventListener("load", queueUpdate);

    desktopQuery.addEventListener("change", queueUpdate);

    // Recalculate when images and gallery dimensions change.
    const observer = new ResizeObserver(queueUpdate);

    observer.observe(track);
    observer.observe(viewport);

    return () => {
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      window.removeEventListener("load", queueUpdate);

      desktopQuery.removeEventListener("change", queueUpdate);

      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduced, galleryStills.length]);

  if (galleryStills.length === 0) return null;

  // Shared image card.
  const renderImage = (still: Still, index: number) => (
    <figure
      key={still.src}
      className="min-w-0"
    >
      <div
        className={`relative w-full overflow-hidden rounded-xl md:rounded-2xl bg-coal ${
          still.shape === "landscape"
            ? "aspect-[16/9]"
            : "aspect-[3/4]"
        }`}
      >
        <Image
          src={still.src}
          alt={still.alt || `${title} project image ${index + 1}`}
          fill
          draggable={false}
          sizes="(max-width: 1023px) 50vw, 65vw"
          className="object-cover transition-transform duration-700 hover:scale-[1.025]"
        />
      </div>

      {still.alt && (
        <figcaption className="mt-2 md:mt-3 text-xs md:text-sm leading-snug text-paper/60">
          {still.alt}
        </figcaption>
      )}
    </figure>
  );

  return (
    <section
      aria-label={`Stills from ${title}`}
      className="relative w-full bg-ink text-paper"
    >
      {/* =========================================
          MOBILE / TABLET GALLERY
          Mobile: 1 column
          SM / MD: 2 columns
      ========================================= */}

      <div className="block lg:hidden">
        <Band aria-label={`Stills from ${title}`}>
          <div className="mb-7 md:mb-10">

            <h2 className="display-3 mt-3 !text-[clamp(2rem,5vw,3.5rem)]">
              {title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 md:gap-7">
            {galleryStills.map((still, index) => (
              <div
                key={still.src}
                data-reveal
                data-delay={(index % 4) * 0.08}
                className="min-w-0"
              >
                {renderImage(still, index)}
              </div>
            ))}
          </div>
        </Band>
      </div>

      {/* =========================================
          DESKTOP HORIZONTAL GALLERY
          1024px and above
      ========================================= */}

      {!reduced && (
        <div className="hidden lg:block">
          <div
            ref={runwayRef}
            className="relative"
          >
            <div
              ref={viewportRef}
              className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden"
            >
              {/* Gallery heading */}

              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 pt-24 md:pt-28">
                <div className="mx-auto w-full max-w-[1600px] px-5 md:px-10">
                 
                </div>
              </div>

              {/* Horizontal track */}

              <div
                ref={trackRef}
                className="flex w-max items-center gap-5 px-5 will-change-transform md:gap-8 md:px-10 min-[1600px]:pl-[calc((100vw_-_100rem)/2_+_2.5rem)] min-[1600px]:pr-[calc((100vw_-_100rem)/2_+_2.5rem)]"
              >
                {/* Intro panel */}

                <div className="flex h-[58svh] w-[80vw] shrink-0 flex-col justify-center sm:w-[54vw] md:h-[70svh] lg:w-[34vw]">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/60">
                    Selected frames
                  </p>

                  <h2 className="display-3 mt-4 !text-[clamp(2.2rem,5vw,4.5rem)]">
                    {title}
                  </h2>

                  <p className="mt-6 flex items-center gap-2 font-semibold text-paper/70">
                    Keep scrolling
                    <ArrowRight size={18} />
                  </p>
                </div>

                {/* Project images */}

                {galleryStills.map((still, index) => (
                  <figure
                    key={still.src}
                    className="flex w-max shrink-0 flex-col"
                  >
                    <div
                      className={`relative overflow-hidden rounded-2xl bg-coal ${
                        still.shape === "landscape"
                          ? "aspect-[16/9] h-[58svh] md:h-[70svh]"
                          : "aspect-[3/4] h-[58svh] md:h-[70svh]"
                      }`}
                    >
                      <Image
                        src={still.src}
                        alt={
                          still.alt ||
                          `${title} project image ${index + 1}`
                        }
                        fill
                        draggable={false}
                        sizes={
                          still.shape === "landscape"
                            ? "(max-width: 1280px) 62vw, 65vw"
                            : "(max-width: 1280px) 34vw, 35vw"
                        }
                        className="object-cover"
                      />
                    </div>

                    {still.alt && (
                      <figcaption className="mt-3 text-sm leading-snug text-paper/60">
                        {still.alt}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>

              {/* Bottom scroll indicator */}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 pb-6 md:pb-8">
                <div className="mx-auto w-full max-w-[1600px] px-5 md:px-10">
                  <span
                    ref={hintRef}
                    className="mb-3 flex items-center gap-2 text-sm font-semibold text-paper/70"
                  >
                    Scroll
                    <ArrowRight size={16} />
                  </span>

                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-white/15"
                  >
                    <div
                      ref={barRef}
                      className="h-full w-full origin-left scale-x-0 bg-paper"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reduced motion: static grid on desktop too */}

      {reduced && (
        <div className="hidden lg:block">
          <Band aria-label={`Stills from ${title}`}>
            <div className="mb-10">
              <h2 className="display-3 mt-4">{title}</h2>
            </div>

            <div className="grid grid-cols-2 gap-7">
              {galleryStills.map((still, index) => (
                <div key={still.src}>
                  {renderImage(still, index)}
                </div>
              ))}
            </div>
          </Band>
        </div>
      )}
    </section>
  );
}

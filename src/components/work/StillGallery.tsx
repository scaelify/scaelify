import Image from "next/image";
import Band from "@/components/ui/Band";
import type { Still } from "@/data/work";

/** Stills at their own proportions, stepped down the page so they read as a sequence. */
export default function StillGallery({ stills, title }: { stills: Still[]; title: string }) {
  const columns = stills.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : stills.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  const mixed = stills.some((still) => still.shape === "landscape");

  return (
    <Band aria-label={`Stills from ${title}`}>
      <ul className={`grid gap-5 md:gap-7 ${mixed ? "sm:grid-cols-12 sm:items-start" : columns}`}>
        {stills.map((still, i) => (
          <li key={still.src} data-reveal data-delay={(i % 4) * 0.08} className={mixed ? (still.shape === "landscape" ? "sm:col-span-12" : "sm:col-span-6") : i % 2 ? "sm:mt-16" : ""}>
            <figure className={`relative overflow-hidden rounded-2xl bg-coal ${still.shape === "landscape" ? "aspect-[16/9]" : "aspect-[3/4]"}`}>
              <Image src={still.src} alt={still.alt} fill sizes={still.shape === "landscape" ? "(max-width: 1600px) 100vw, 1520px" : "(max-width: 640px) 100vw, 50vw"} className="object-cover" />
            </figure>
          </li>
        ))}
      </ul>
    </Band>
  );
}

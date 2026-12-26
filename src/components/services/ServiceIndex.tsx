"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import type { Service } from "@/data/services";
import { prefersReducedMotion } from "@/lib/scroll";

/** Contents list for /services. With a mouse, a preview image trails the cursor;
    on touch the same image sits in the row. */
export default function ServiceIndex({ services }: { services: Service[] }) {
  const list = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const area = list.current;
    const card = preview.current;
    if (!area || !card || !window.matchMedia("(hover: hover)").matches || prefersReducedMotion()) return;
    const moveX = gsap.quickTo(card, "x", { duration: 0.55, ease: "power3" });
    const moveY = gsap.quickTo(card, "y", { duration: 0.55, ease: "power3" });
    const tilt = gsap.quickTo(card, "rotation", { duration: 0.7, ease: "power3" });
    let lastX = 0;
    const place = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      moveX(event.clientX - box.left);
      moveY(event.clientY - box.top);
      tilt(gsap.utils.clamp(-9, 9, (event.clientX - lastX) * 0.7));
      lastX = event.clientX;
    };
    area.addEventListener("pointermove", place);
    return () => area.removeEventListener("pointermove", place);
  }, []);

  return (
    <ol ref={list} onPointerLeave={() => setActive(null)} className="fade-up relative mt-14 border-t border-white/15 md:mt-20" style={{ "--i": 2 } as React.CSSProperties}>
      {services.map((service, i) => (
        <li key={service.slug} className="border-b border-white/15">
          <a href={`#${service.slug}`} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className={`group flex items-center gap-4 py-4 transition-opacity duration-300 md:gap-10 md:py-6 ${active !== null && active !== i ? "opacity-40" : ""}`}>
            <span className="w-6 shrink-0 text-sm font-semibold text-smoke md:w-12">{service.n}</span>
            <span className="flex-1 text-[clamp(1.25rem,4.3vw,3.9rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] mouse:group-hover:translate-x-3">{service.title}</span>
            <span className="relative hidden h-14 w-14 shrink-0 overflow-hidden rounded-lg touch:block">
              <Image src={service.preview.src} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <ArrowDown aria-hidden="true" className="h-5 w-5 shrink-0 text-smoke transition-transform duration-500 group-hover:translate-y-1 group-hover:text-paper touch:hidden md:h-7 md:w-7" />
          </a>
        </li>
      ))}
      <li aria-hidden="true" className="pointer-events-none absolute left-0 top-0 touch:hidden">
        <div ref={preview}>
          <div className={`relative -ml-[8.5rem] -mt-[10.5rem] h-[21rem] w-[17rem] overflow-hidden rounded-2xl transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}>
            {services.map((service, i) => (
              <Image key={service.slug} src={service.preview.src} alt="" fill sizes="272px"
                className={`object-cover transition-[opacity,transform] duration-500 ${active === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            ))}
          </div>
        </div>
      </li>
    </ol>
  );
}

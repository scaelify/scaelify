
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function Effects() {
  const glowCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = glowCanvas.current;
    const context = canvas?.getContext("2d");

    if (
      !canvas ||
      !context ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const followers = [
      { x: 0, y: 0, lag: 0.14, size: 1.15, strength: 1 },
      { x: 0, y: 0, lag: 0.085, size: 0.85, strength: 0.85 },
      { x: 0, y: 0, lag: 0.045, size: 0.6, strength: 0.7 },
      { x: 0, y: 0, lag: 0.025, size: 0.38, strength: 0.6 },
    ];

    let targetX = 0;
    let targetY = 0;
    let width = 0;
    let height = 0;
    let opacity = 0;
    let lastMove = 0;
    let lastFrame = 0;
    let raf = 0;
    let active = false;
    let initialized = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const animate = (time: number) => {
      raf = 0;

      const delta = Math.min(time - (lastFrame || time), 48);
      lastFrame = time;

      const isActive = active && time - lastMove < 1800;
      const opacityTarget = isActive ? 1 : 0;

      opacity +=
        (opacityTarget - opacity) * (isActive ? 0.09 : 0.04);

      context.clearRect(0, 0, width, height);

      if (opacity > 0.003) {
        // 50% less glow area than previous version
        const radius = Math.max(
          55,
          Math.min(117, Math.min(width, height) * 0.12)
        );

        const velocityX = targetX - followers[0].x;
        const velocityY = targetY - followers[0].y;
        const speed = Math.hypot(velocityX, velocityY);
        const stretchX = 1 + Math.min(0.4, speed / 24);
        const angle = Math.atan2(velocityY, velocityX);

        const frameFactor = delta / 16.67;

        context.globalCompositeOperation = "screen";

        followers.forEach((follower, index) => {
          const follow =
            1 - Math.pow(1 - follower.lag, frameFactor);

          follower.x += (targetX - follower.x) * follow;
          follower.y += (targetY - follower.y) * follow;

          const blobRadius = radius * follower.size;

          context.save();

          context.translate(follower.x, follower.y);
          context.rotate(angle);

          context.scale(
            index === 0
              ? stretchX
              : 1 + (stretchX - 1) * 0.5,
            1 - (stretchX - 1) * 0.12
          );

          const gradient = context.createRadialGradient(
            0, 0, 0,
            0, 0, blobRadius
          );

          gradient.addColorStop(
            0,
            `rgba(244, 148, 50, ${0.18 * follower.strength * opacity})`
          );

          gradient.addColorStop(
            0.18,
            `rgba(244, 148, 50, ${0.1 * follower.strength * opacity})`
          );

          gradient.addColorStop(
            0.42,
            `rgba(244, 148, 50, ${0.055 * follower.strength * opacity})`
          );

          gradient.addColorStop(
            0.7,
            `rgba(244, 148, 50, ${0.02 * follower.strength * opacity})`
          );

          gradient.addColorStop(
            1,
            "rgba(244, 148, 50, 0)"
          );

          context.fillStyle = gradient;

          context.fillRect(
            -blobRadius,
            -blobRadius,
            blobRadius * 2,
            blobRadius * 2
          );

          context.restore();
        });

        context.globalCompositeOperation = "source-over";
      }

      if (isActive || opacity > 0.003) {
        raf = window.requestAnimationFrame(animate);
      } else {
        lastFrame = 0;
      }
    };

    const startAnimation = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      lastMove = performance.now();
      active = true;

      if (!initialized) {
        followers.forEach((follower) => {
          follower.x = targetX;
          follower.y = targetY;
        });

        initialized = true;
      }

      startAnimation();
    };

    const onPointerLeave = () => {
      active = false;
      lastMove = 0;
      startAnimation();
    };

    resize();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, {
      capture: true,
      passive: true,
    });
    window.addEventListener("blur", onPointerLeave);

    document.documentElement.addEventListener(
      "pointerleave",
      onPointerLeave
    );

    return () => {
      window.cancelAnimationFrame(raf);

      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove, true);
      window.removeEventListener("blur", onPointerLeave);

      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      );
    };
  }, []);

  // Smooth scrolling and GSAP animations
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let raf = 0;

    if (!reduced) {
      lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };

      raf = requestAnimationFrame(loop);
    }

    const ctx = gsap.context(() => {
      if (reduced) return;

      // Hero letters animation
      gsap.fromTo(
        ".hero-letter",
        { yPercent: 115, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.15,
          ease: "power4.out",
          stagger: 0.045,
          delay: 0.15,
        }
      );

      // Hero content fade
      gsap.fromTo(
        "[data-hero-fade]",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.7,
        }
      );

      // Scroll reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            delay: parseFloat(el.dataset.delay || "0"),
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
            },
          }
        );
      });

      // Media clip reveal
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          {
            clipPath: "inset(12% 4% 12% 4% round 24px)",
            scale: 0.985,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 45%",
              scrub: true,
            },
          }
        );
      });

      // Gentle parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return (
    <canvas
      ref={glowCanvas}
      aria-hidden="true"
      className="interactive-glow"
    />
  );
}

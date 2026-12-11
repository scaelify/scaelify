"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => setVisible(false), 1700);
    const unmountTimer = window.setTimeout(() => setMounted(false), 2300);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`preloader${visible ? "" : " preloader--hidden"}`}
      role="status"
      aria-label="Loading SCAELIFY"
      aria-hidden={!visible}
    >
      <svg className="preloader__network" aria-hidden="true">
        <defs>
          <pattern id="preloader-network" width="180" height="156" patternUnits="userSpaceOnUse">
            <path d="M0 0h90l45 78h90M0 156h90l45-78h90M90 0v156M0 78h180M0 0l90 78 90-78M0 156l90-78 90 78" />
            <circle cx="0" cy="0" r="2" />
            <circle cx="90" cy="0" r="2" />
            <circle cx="180" cy="0" r="2" />
            <circle cx="45" cy="78" r="2" />
            <circle cx="135" cy="78" r="2" />
            <circle cx="0" cy="156" r="2" />
            <circle cx="90" cy="156" r="2" />
            <circle cx="180" cy="156" r="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#preloader-network)" />
      </svg>
      <Image
        className="preloader__logo"
        src="/assets/logo/scaelify-logo-white.png"
        alt="SCAELIFY"
        width={1800}
        height={426}
        priority
      />
    </div>
  );
}

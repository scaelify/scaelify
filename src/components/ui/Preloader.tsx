"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Preloader() {
  // Brand moment on the homepage only; inner pages open straight away.
  const onHome = usePathname() === "/";
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(onHome);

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

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({
      duration: 680,
      easing: "ease-out-cubic",
      once: true,
      offset: 48,
      disable: () =>
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

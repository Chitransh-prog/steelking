"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export function IndustrialMarquee({ text }: { text: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 32,
      ease: "none",
      repeat: -1,
    });

    const onEnter = () => tween.pause();
    const onLeave = () => tween.resume();
    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);

    return () => {
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
      tween.kill();
    };
  }, []);

  const cleaned = text.replace(/\s*\/\/\/\s*/g, " · ");
  const content = `${cleaned} · `;

  return (
    <div
      aria-label="Standards and material divisions"
      className="bg-graphite text-on-dark-2 border-b border-steel-dark overflow-hidden select-none"
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap py-3 text-sm w-max will-change-transform"
      >
        <span className="pr-8">{content}</span>
        <span className="pr-8">{content}</span>
        <span className="pr-8">{content}</span>
        <span className="pr-8">{content}</span>
      </div>
    </div>
  );
}

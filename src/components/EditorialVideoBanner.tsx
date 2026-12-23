"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface EditorialVideoBannerProps {
  lines: string[];
  subtext: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  videoUrl?: string;
  showVideo?: boolean;
}

export function EditorialVideoBanner({
  lines,
  subtext,
  ctaLabel,
  ctaHref,
  imageUrl,
  videoUrl,
  showVideo = true,
}: EditorialVideoBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const hasVideo = Boolean(showVideo && videoUrl);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaWrapRef.current,
        { scale: 1.0, yPercent: -4 },
        {
          scale: 1.12,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(".editorial-line", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-obsidian text-on-dark overflow-hidden border-b border-obsidian"
    >
      <div ref={mediaWrapRef} className="absolute inset-0 will-change-transform">
        {hasVideo ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={imageUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-80"
          />
        ) : (
          <img
            src={imageUrl}
            alt="Precision structural steel processing"
            className="w-full h-full object-cover opacity-75"
          />
        )}
      </div>

      <div className="editorial-scrim absolute inset-0" />

      <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 py-20 md:py-28 lg:py-32">
        <div className="max-w-xl space-y-5">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.025em] leading-[1.02]">
            {lines.map((line, i) => (
              <span key={i} className="overflow-hidden block">
                <span className="editorial-line block">{line}</span>
              </span>
            ))}
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="120"
            className="text-base text-on-dark-2 leading-relaxed max-w-[44ch]"
          >
            {subtext}
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="pt-2 flex flex-wrap items-center gap-3"
          >
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center bg-surface text-obsidian px-6 h-12 text-sm font-medium hover:bg-concrete transition-colors"
            >
              {ctaLabel}
            </Link>

            {hasVideo && (
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center justify-center gap-2 border border-on-dark-2/60 text-on-dark px-5 h-12 text-sm font-medium hover:bg-surface hover:text-obsidian transition-colors cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" /> Pause reel
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" /> Play reel
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

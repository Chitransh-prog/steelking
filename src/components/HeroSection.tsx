"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, Play, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SteelMonolith3D } from "./SteelMonolith3D";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  brandName: string;
  isoCertification: string;
  foundedYear: string;
  displayWord: string;
  topLeftLines: string[];
  bottomRightLines: string[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  heroImage: string;
  heroVideoUrl?: string;
  showHeroVideo?: boolean;
  editorialVideoUrl?: string;
  statValue?: string;
  statLabel?: string;
}

export function HeroSection({
  brandName,
  isoCertification,
  foundedYear,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaHref,
  heroImage,
  heroVideoUrl,
  showHeroVideo = true,
  editorialVideoUrl = "/videos/editorial-steel.mp4",
  statValue = "2,400+",
  statLabel = "Projects and sites supplied",
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftHeadRef = useRef<HTMLDivElement>(null);
  const rightHeadRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeReel =
    editorialVideoUrl || heroVideoUrl || "/videos/editorial-steel.mp4";
  const hasVideo = Boolean(showHeroVideo && activeReel);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(leftHeadRef.current, {
        x: -36,
        opacity: 0,
        duration: 0.72,
      })
        .from(
          rightHeadRef.current,
          { x: 36, opacity: 0, duration: 0.72 },
          "-=0.64"
        )
        .from(
          ".h3d-detail",
          { y: 16, opacity: 0, duration: 0.55, stagger: 0.08 },
          "-=0.42"
        );

      gsap.to(leftHeadRef.current, {
        xPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(rightHeadRef.current, {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const next = sectionRef.current?.nextElementSibling as HTMLElement | null;
    next?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        ref={sectionRef}
        className="hero-stage-bg relative overflow-x-clip border-b border-obsidian"
      >
        <div
          aria-hidden="true"
          className="hero-floor-glow pointer-events-none absolute inset-x-0 bottom-0 h-48"
        />

        {/* Single quiet architectural orbital ring behind the 3D centerpiece */}
        <div
          aria-hidden="true"
          className="orbital-ring-round pointer-events-none hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[52%] w-[480px] h-[480px] xl:w-[540px] xl:h-[540px] border border-obsidian/12"
        />

        <div className="relative max-w-[1440px] mx-auto px-4 md:px-10 pt-8 pb-8 md:pt-10 md:pb-10 min-h-[min(86dvh,760px)] flex flex-col justify-between">
          {/* 3-Column Hero Stage: Left Typography | Center Floating 3D Monolith | Right Typography */}
          <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0 my-auto">
            {/* LEFT */}
            <div className="relative z-20 lg:col-span-4 flex flex-col justify-center gap-8 lg:pr-4 order-2 lg:order-1">
              <div ref={leftHeadRef} className="will-change-transform">
                <h1 className="hero-display-text text-obsidian">
                  Build
                </h1>
              </div>

              <div className="h3d-detail flex flex-col gap-5 max-w-[34ch]">
                <p className="text-base text-steel-body leading-relaxed">
                  Mill-certified structural steel, TMT bars, and materials dispatched from stockyard.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={primaryCtaHref}
                    className="inline-flex items-center justify-center bg-obsidian text-on-dark px-6 h-12 text-sm font-medium whitespace-nowrap hover:bg-graphite transition-colors"
                  >
                    {primaryCtaLabel}
                  </Link>
                  <Link
                    href={secondaryCtaHref}
                    className="inline-flex items-center justify-center border border-obsidian text-obsidian px-6 h-12 text-sm font-medium whitespace-nowrap hover:bg-obsidian hover:text-on-dark transition-colors"
                  >
                    Request quote
                  </Link>
                </div>
              </div>
            </div>

            {/* CENTER 3D FLOATING MONOLITH */}
            <div className="relative z-10 lg:col-span-4 h-[400px] sm:h-[480px] lg:h-[600px] xl:h-[640px] flex items-center justify-center order-1 lg:order-2 lg:-mx-20 xl:-mx-28 min-w-0">
              <SteelMonolith3D />
            </div>

            {/* RIGHT */}
            <div className="relative z-20 lg:col-span-4 flex flex-col justify-center gap-8 lg:items-end lg:text-right order-3">
              <div ref={rightHeadRef} className="will-change-transform">
                <div
                  aria-hidden="true"
                  className="hero-display-text text-obsidian"
                >
                  <span className="block">with</span>
                  <span className="block">steel</span>
                </div>
              </div>

              <div className="h3d-detail flex flex-col lg:items-end gap-5 w-full max-w-xs">
                <div>
                  <p className="text-4xl font-bold font-mono tabular-nums text-obsidian leading-none">
                    {statValue}
                  </p>
                  <p className="text-sm text-steel-muted mt-1.5">
                    {statLabel}
                  </p>
                </div>

                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="group inline-flex items-center gap-3 border border-steel-border bg-surface px-3 py-2.5 text-left hover:border-obsidian transition-colors cursor-pointer"
                  >
                    <span className="w-8 h-8 bg-obsidian text-on-dark flex items-center justify-center shrink-0">
                      <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-obsidian whitespace-nowrap">
                      Watch yard reel (0:16)
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quiet Bottom Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-steel-border text-sm text-steel-muted">
            <button
              type="button"
              onClick={handleScrollDown}
              className="inline-flex items-center gap-2 text-obsidian hover:opacity-70 transition-opacity cursor-pointer"
            >
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
              <span>Explore divisions</span>
            </button>

            <p className="text-sm">
              {brandName}, established {foundedYear}, {isoCertification}
            </p>
          </div>
        </div>
      </section>

      {/* Fullscreen MP4 Showreel Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Steel King yard reel"
        >
          <div
            className="w-full max-w-4xl bg-obsidian border border-steel-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-steel-dark text-on-dark text-sm">
              <span>{brandName} yard and supply reel</span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close video"
                className="p-1.5 hover:opacity-70 transition-opacity cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <video
              src={activeReel}
              poster={heroImage}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-full aspect-video bg-obsidian"
            />
          </div>
        </div>
      )}
    </>
  );
}

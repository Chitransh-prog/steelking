"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Film } from "./Film";
import gsap from "gsap";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

export interface SectionSlide {
  id: string;
  kicker: string;
  title: string;
  description: string;
  meta?: string;
  image: string;
  videoUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

interface SectionSliderProps {
  heading: string;
  subheading?: string;
  slides: SectionSlide[];
  theme?: "light" | "dark";
  autoPlayMs?: number;
}

export function SectionSlider({
  heading,
  slides,
  theme = "light",
  autoPlayMs = 6000,
}: SectionSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const total = slides.length;

  const goTo = useCallback(
    (nextIdx: number) => {
      if (total === 0) return;
      setIndex(((nextIdx % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (paused || total <= 1 || autoPlayMs <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, total, autoPlayMs]);

  useEffect(() => {
    const active = track.current?.children[index];
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = gsap.from(active.querySelectorAll("h3, p"), {
      y: 16, opacity: 0, stagger: .08, delay: .15, duration: .52,
      ease: "power3.out", clearProps: "opacity,transform",
    });
    return () => { animation.revert(); };
  }, [index]);

  if (total === 0) return null;

  const isDark = theme === "dark";
  const borderCls = isDark ? "border-steel-dark" : "border-obsidian";
  const bgCls = isDark ? "bg-obsidian text-on-dark" : "bg-surface text-obsidian";
  const mutedCls = isDark ? "text-steel-muted-dark" : "text-steel-muted";
  const btnCls = isDark
    ? "border-steel-dark text-on-dark hover:bg-surface hover:text-obsidian"
    : "border-obsidian text-obsidian hover:bg-obsidian hover:text-on-dark";

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 50) {
      goTo(dx < 0 ? index + 1 : index - 1);
    }
  };

  return (
    <section
      data-aos="fade-up"
      className={`border ${borderCls} ${bgCls} overflow-hidden`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={heading}
    >
      {/* Top Bar */}
      <div className={`px-6 py-4 border-b ${borderCls} flex flex-wrap items-center justify-between gap-4`}>
        <h2 className="text-xl font-semibold tracking-[-0.01em]">{heading}</h2>

        <div className="flex items-center gap-2">
          <span className={`tabular-nums text-sm mr-2 ${mutedCls}`}>
            {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
            className={`w-10 h-10 border flex items-center justify-center transition-colors cursor-pointer ${btnCls}`}
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
            className={`w-10 h-10 border flex items-center justify-center transition-colors cursor-pointer ${btnCls}`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
            className={`w-10 h-10 border flex items-center justify-center transition-colors cursor-pointer ${btnCls}`}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sliding Track */}
      <div
        className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div
          ref={track}
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={slide.id} inert={i !== index} className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-obsidian overflow-hidden">
                {slide.videoUrl ? (
                  <Film src={slide.videoUrl} poster={slide.image} paused={paused || index !== i} />
                ) : (
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className={`lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l ${borderCls}`}>
                <div className="space-y-3">
                  {slide.meta && (
                    <span className={`text-xs ${mutedCls} block`}>{slide.meta}</span>
                  )}
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight">
                    {slide.title}
                  </h3>
                  <p className={`text-base leading-relaxed max-w-[44ch] ${isDark ? "text-on-dark-2" : "text-steel-body"}`}>
                    {slide.description}
                  </p>
                </div>

                {slide.ctaHref && slide.ctaLabel && (
                  <Link
                    href={slide.ctaHref}
                    className={`inline-flex items-center justify-center self-start px-6 h-11 text-sm font-medium border transition-colors ${
                      isDark
                        ? "bg-surface text-obsidian border-surface hover:bg-transparent hover:text-on-dark"
                        : "bg-obsidian text-on-dark border-obsidian hover:bg-surface hover:text-obsidian"
                    }`}
                  >
                    {slide.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Tabs */}
      <div
        className={`grid border-t ${borderCls} overflow-x-auto`}
        style={{ gridTemplateColumns: `repeat(${total}, minmax(120px, 1fr))` }}
      >
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              className={`px-4 py-3 text-left text-xs font-medium truncate border-r last:border-r-0 ${borderCls} transition-colors cursor-pointer ${
                active
                  ? isDark
                    ? "bg-surface text-obsidian"
                    : "bg-obsidian text-on-dark"
                  : isDark
                  ? "text-steel-muted-dark hover:text-on-dark"
                  : "text-steel-muted hover:text-obsidian"
              }`}
            >
              {slide.kicker}
            </button>
          );
        })}
      </div>
    </section>
  );
}


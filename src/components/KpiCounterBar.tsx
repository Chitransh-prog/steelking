"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  label: string;
  value: string;
}

function parseStat(raw: string): { num: number; suffix: string; hasComma: boolean } | null {
  const match = raw.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const num = Number(match[1].replace(/,/g, ""));
  if (Number.isNaN(num)) return null;
  return { num, suffix: match[2], hasComma: match[1].includes(",") };
}

export function KpiCounterBar({ stats }: { stats: StatItem[] }) {
  const wrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const nodes = wrap.querySelectorAll<HTMLElement>("[data-stat-value]");
      nodes.forEach((node) => {
        const raw = node.dataset.statValue || "";
        const parsed = parseStat(raw);
        if (!parsed) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: parsed.num,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrap,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            const formatted = parsed.hasComma
              ? rounded.toLocaleString("en-IN")
              : String(rounded);
            node.textContent = `${formatted}${parsed.suffix}`;
          },
        });
      });
    }, wrap);

    return () => ctx.revert();
  }, [stats]);

  return (
    <section ref={wrapRef} className="bg-surface border-b border-obsidian">
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-steel-border">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            data-aos="fade-up"
            data-aos-delay={String(idx * 60)}
            className="px-6 py-9 md:py-11"
          >
            <p
              data-stat-value={stat.value}
              className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-obsidian"
            >
              {stat.value}
            </p>
            <p className="text-sm text-steel-muted mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

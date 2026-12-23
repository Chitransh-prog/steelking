"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FAQItem } from "@/lib/types";

export function FaqAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  return (
    <div className="border-t border-obsidian divide-y divide-steel-border">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="bg-concrete">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              className="w-full py-5 px-2 flex items-start justify-between gap-6 text-left hover:bg-surface transition-colors cursor-pointer"
            >
              <h3 className="text-base md:text-lg font-semibold text-obsidian leading-snug">
                {faq.question}
              </h3>
              <span className="w-8 h-8 border border-obsidian flex items-center justify-center shrink-0 mt-0.5">
                {isOpen ? (
                  <Minus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="pr-12 pb-6 px-2 text-base text-steel-body leading-relaxed max-w-[68ch]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

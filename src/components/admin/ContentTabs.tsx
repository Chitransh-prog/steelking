"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { CompanyInfo, FAQItem, HeroContent, SeoConfig } from "@/lib/types";

export function SiteContentTab({
  hero,
  faqs,
  onReload,
  notify,
}: {
  hero: HeroContent;
  faqs: FAQItem[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [form, setForm] = useState<HeroContent>(hero);
  const [faqList, setFaqList] = useState<FAQItem[]>(faqs);
  const [saving, setSaving] = useState(false);

  const saveAll = async () => {
    setSaving(true);
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hero: form, faqs: faqList }),
    });
    setSaving(false);
    if (res.ok) {
      notify("Homepage content & FAQs saved.");
      await onReload();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Hero, Banners & FAQs</h2>
          <p className="text-xs text-steel-muted">Edit all homepage copy, CTAs, images, AI Overview summary, and FAQ schema answers.</p>
        </div>
        <button type="button" onClick={saveAll} disabled={saving} className="bg-obsidian text-on-dark px-6 py-2.5 text-xs cursor-pointer">
          {saving ? "Saving…" : "Save All Changes"}
        </button>
      </div>

      <div className="bg-surface border border-obsidian p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Top Announcement Bar</span>
          <input value={form.announcementBar} onChange={(e) => setForm({ ...form, announcementBar: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="flex items-center gap-2 text-xs md:col-span-2">
          <input type="checkbox" checked={form.showAnnouncement} onChange={(e) => setForm({ ...form, showAnnouncement: e.target.checked })} className="w-4 h-4 accent-obsidian" />
          Show Announcement Bar
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Giant Hero Display Word</span>
          <input value={form.displayWord} onChange={(e) => setForm({ ...form, displayWord: e.target.value })} className="w-full border border-obsidian px-3 py-2 font-bold" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Hero Image URL</span>
          <input value={form.heroImage} onChange={(e) => setForm({ ...form, heroImage: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Hero Ambient MP4 Video URL</span>
          <input value={form.heroVideoUrl ?? "/videos/hero-steel.mp4"} onChange={(e) => setForm({ ...form, heroVideoUrl: e.target.value })} placeholder="/videos/hero-steel.mp4 or https://..." className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="flex items-center gap-2 text-xs self-end pb-2">
          <input type="checkbox" checked={form.showHeroVideo ?? true} onChange={(e) => setForm({ ...form, showHeroVideo: e.target.checked })} className="w-4 h-4 accent-obsidian" />
          Enable Hero MP4 Backdrop
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Editorial Banner MP4 Video URL</span>
          <input value={form.editorialVideoUrl ?? "/videos/editorial-steel.mp4"} onChange={(e) => setForm({ ...form, editorialVideoUrl: e.target.value })} placeholder="/videos/editorial-steel.mp4 or https://..." className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="flex items-center gap-2 text-xs self-end pb-2">
          <input type="checkbox" checked={form.showEditorialVideo ?? true} onChange={(e) => setForm({ ...form, showEditorialVideo: e.target.checked })} className="w-4 h-4 accent-obsidian" />
          Enable Editorial MP4 Reel
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Industrial Marquee Ticker Text</span>
          <input value={form.marqueeText ?? ""} onChange={(e) => setForm({ ...form, marqueeText: e.target.value })} placeholder="IS 1786 FE-550D TMT /// IS 2062 BEAMS /// ..." className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Top-Left Micro Label</span>
          <textarea rows={3} value={form.topLeftKicker} onChange={(e) => setForm({ ...form, topLeftKicker: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Bottom-Right Micro Label</span>
          <textarea rows={3} value={form.bottomRightKicker} onChange={(e) => setForm({ ...form, bottomRightKicker: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Primary CTA Label</span>
          <input value={form.primaryCtaLabel} onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Secondary CTA Label</span>
          <input value={form.secondaryCtaLabel} onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Editorial Banner Headline</span>
          <textarea rows={3} value={form.editorialHeadline} onChange={(e) => setForm({ ...form, editorialHeadline: e.target.value })} className="w-full border border-obsidian px-3 py-2 font-bold" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Editorial Subtext</span>
          <textarea rows={3} value={form.editorialSubtext} onChange={(e) => setForm({ ...form, editorialSubtext: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">AI Overview / Quick Answer Summary</span>
          <textarea rows={3} value={form.aiOverviewSummary} onChange={(e) => setForm({ ...form, aiOverviewSummary: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">FAQ Schema Items ({faqList.length})</h3>
          <button
            type="button"
            onClick={() =>
              setFaqList([
                ...faqList,
                { id: `faq-${Date.now()}`, category: "General", order: faqList.length + 1, question: "", answer: "" },
              ])
            }
            className="border border-obsidian bg-surface px-4 py-2 text-xs flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add FAQ
          </button>
        </div>
        <div className="space-y-3">
          {faqList.map((faq, idx) => (
            <div key={faq.id} className="bg-surface border border-obsidian p-4 space-y-2">
              <div className="flex gap-2">
                <input
                  placeholder="Category"
                  value={faq.category}
                  onChange={(e) => {
                    const next = [...faqList];
                    next[idx] = { ...faq, category: e.target.value };
                    setFaqList(next);
                  }}
                  className="w-36 border border-obsidian px-2.5 py-1.5 text-xs"
                />
                <input
                  placeholder="Question"
                  value={faq.question}
                  onChange={(e) => {
                    const next = [...faqList];
                    next[idx] = { ...faq, question: e.target.value };
                    setFaqList(next);
                  }}
                  className="flex-1 border border-obsidian px-3 py-1.5 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setFaqList(faqList.filter((_, i) => i !== idx))}
                  className="p-2 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                placeholder="Direct concise answer (40–60 words ideal for AI Overviews)..."
                value={faq.answer}
                onChange={(e) => {
                  const next = [...faqList];
                  next[idx] = { ...faq, answer: e.target.value };
                  setFaqList(next);
                }}
                className="w-full border border-steel-border focus:border-obsidian px-3 py-2 text-sm outline-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CompanyTab({
  company,
  onReload,
  notify,
}: {
  company: CompanyInfo;
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [form, setForm] = useState<CompanyInfo>(company);
  const [areasText, setAreasText] = useState(company.serviceAreas.join(", "));
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        company: {
          ...form,
          serviceAreas: areasText.split(",").map((s) => s.trim()).filter(Boolean),
        },
      }),
    });
    setSaving(false);
    if (res.ok) {
      notify("Company info updated across storefront & JSON-LD.");
      await onReload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Company Profile & Contact</h2>
          <p className="text-xs text-steel-muted">Updates header wordmark, footer, About page, Contact page, LocalBusiness schema & llms.txt.</p>
        </div>
        <button type="button" onClick={save} disabled={saving} className="bg-obsidian text-on-dark px-6 py-2.5 text-xs cursor-pointer">
          {saving ? "Saving…" : "Save Company Info"}
        </button>
      </div>

      <div className="bg-surface border border-obsidian p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {(
          [
            ["Brand Name", "brandName"],
            ["Header Wordmark", "wordmark"],
            ["Legal Entity Name", "legalName"],
            ["Tagline", "tagline"],
            ["Founded Year", "foundedYear"],
            ["ISO Certification", "isoCertification"],
            ["GSTIN", "gstin"],
            ["CIN", "cin"],
            ["Phone", "phone"],
            ["WhatsApp", "whatsapp"],
            ["General Email", "email"],
            ["Sales Email", "salesEmail"],
            ["Address Line 1", "addressLine1"],
            ["Address Line 2", "addressLine2"],
            ["City", "city"],
            ["State", "state"],
            ["Postal Code", "postalCode"],
            ["Business Hours", "businessHours"],
          ] as [string, keyof CompanyInfo][]
        ).map(([label, key]) => (
          <label key={key} className="space-y-1">
            <span className="text-xs text-steel-muted">{label}</span>
            <input
              value={String(form[key] ?? "")}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full border border-obsidian px-3 py-2"
            />
          </label>
        ))}

        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Service Areas (comma-separated, powers GEO LocalBusiness schema)</span>
          <input value={areasText} onChange={(e) => setAreasText(e.target.value)} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">About Story</span>
          <textarea rows={4} value={form.aboutStory} onChange={(e) => setForm({ ...form, aboutStory: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Footer Copyright Text</span>
          <input value={form.copyrightText} onChange={(e) => setForm({ ...form, copyrightText: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
      </div>
    </div>
  );
}

export function SeoTab({
  seo,
  seoScore,
  onReload,
  notify,
}: {
  seo: SeoConfig;
  seoScore: number;
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [form, setForm] = useState<SeoConfig>(seo);
  const [keywordsText, setKeywordsText] = useState(seo.defaultKeywords.join(", "));
  const [highlightsText, setHighlightsText] = useState(seo.llmsHighlights.join("\n"));
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        seo: {
          ...form,
          defaultKeywords: keywordsText.split(",").map((s) => s.trim()).filter(Boolean),
          llmsHighlights: highlightsText.split("\n").map((s) => s.trim()).filter(Boolean),
        },
      }),
    });
    setSaving(false);
    if (res.ok) {
      notify("SEO / GEO / AEO configuration saved.");
      await onReload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">SEO, GEO, AEO & AI Overview Engine</h2>
          <p className="text-xs text-steel-muted">Live readiness score: <strong className="text-obsidian">{seoScore}%</strong></p>
        </div>
        <button type="button" onClick={save} disabled={saving} className="bg-obsidian text-on-dark px-6 py-2.5 text-xs cursor-pointer">
          {saving ? "Saving…" : "Save SEO Config"}
        </button>
      </div>

      {/* Live Endpoint Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        {[
          { label: "sitemap.xml", href: "/sitemap.xml" },
          { label: "robots.txt", href: "/robots.txt" },
          { label: "llms.txt", href: "/llms.txt" },
          { label: "llms-full.txt", href: "/llms-full.txt" },
        ].map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="bg-surface border border-obsidian px-4 py-3 hover:bg-obsidian hover:text-on-dark flex items-center justify-between">
            <span>{l.label}</span>
            <span></span>
          </a>
        ))}
      </div>

      <div className="bg-surface border border-obsidian p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Canonical Site URL</span>
          <input value={form.siteUrl} onChange={(e) => setForm({ ...form, siteUrl: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="space-y-1">
          <span className="text-xs text-steel-muted">Title Template</span>
          <input value={form.titleTemplate} onChange={(e) => setForm({ ...form, titleTemplate: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Default Meta Title</span>
          <input value={form.defaultTitle} onChange={(e) => setForm({ ...form, defaultTitle: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Default Meta Description</span>
          <textarea rows={2} value={form.defaultDescription} onChange={(e) => setForm({ ...form, defaultDescription: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">Primary Keywords (comma-separated)</span>
          <textarea rows={2} value={keywordsText} onChange={(e) => setKeywordsText(e.target.value)} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">llms.txt Executive Summary (GEO / AI Search)</span>
          <textarea rows={3} value={form.llmsSummary} onChange={(e) => setForm({ ...form, llmsSummary: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
        </label>
        <label className="md:col-span-2 space-y-1">
          <span className="text-xs text-steel-muted">llms.txt Key Facts (one per line)</span>
          <textarea rows={4} value={highlightsText} onChange={(e) => setHighlightsText(e.target.value)} className="w-full border border-obsidian px-3 py-2 text-xs" />
        </label>
        <label className="flex items-center gap-2 text-xs md:col-span-2">
          <input type="checkbox" checked={form.robotsAllowAiCrawlers} onChange={(e) => setForm({ ...form, robotsAllowAiCrawlers: e.target.checked })} className="w-4 h-4 accent-obsidian" />
          Allow AI Crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended)
        </label>
      </div>
    </div>
  );
}

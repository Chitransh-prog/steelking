"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { Category, CustomPage, NavTab, TabLocation } from "@/lib/types";

export function TabsAndPagesTab({
  tabs,
  pages,
  categories,
  onReload,
  notify,
}: {
  tabs: NavTab[];
  pages: CustomPage[];
  categories: Category[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [newTab, setNewTab] = useState({
    label: "",
    href: "/catalog",
    location: "header" as TabLocation,
    type: "route" as NavTab["type"],
  });
  const [newPage, setNewPage] = useState({
    title: "",
    slug: "",
    kicker: "STEEL KING",
    summary: "",
    body: "",
  });

  const addTab = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/tabs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newTab, visible: true }),
    });
    if (res.ok) {
      setNewTab({ label: "", href: "/catalog", location: "header", type: "route" });
      notify("Navigation tab added.");
      await onReload();
    }
  };

  const updateTab = async (tab: NavTab, patch: Partial<NavTab>) => {
    const res = await fetch(`/api/admin/tabs/${tab.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      notify("Tab updated.");
      await onReload();
    }
  };

  const moveTab = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= tabs.length) return;
    const next = [...tabs];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    await fetch("/api/admin/tabs", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tabs: next }),
    });
    await onReload();
  };

  const deleteTab = async (id: string) => {
    const res = await fetch(`/api/admin/tabs/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Tab deleted.");
      await onReload();
    }
  };

  const addPage = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newPage, published: true }),
    });
    if (res.ok) {
      const j = await res.json();
      setNewPage({ title: "", slug: "", kicker: "STEEL KING", summary: "", body: "" });
      notify(`Page created at /pages/${j.page.slug}`);
      await onReload();
    }
  };

  const deletePage = async (id: string) => {
    if (!confirm("Delete this page?")) return;
    const res = await fetch(`/api/admin/pages/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Page deleted.");
      await onReload();
    }
  };

  return (
    <div className="space-y-10">
      {/* Header & Footer Tabs Manager */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold">Navigation Tabs ({tabs.length})</h2>
          <p className="text-xs text-steel-muted">
            Control the exact number, labels, order, visibility, and destination of header & footer tabs across the live site.
          </p>
        </div>

        <form onSubmit={addTab} className="bg-surface border border-obsidian p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
          <input
            required
            placeholder="Tab Label (e.g. Roofing)"
            value={newTab.label}
            onChange={(e) => setNewTab({ ...newTab, label: e.target.value })}
            className="md:col-span-3 border border-obsidian px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Href (/catalog/gi-roofing or /pages/slug)"
            value={newTab.href}
            onChange={(e) => setNewTab({ ...newTab, href: e.target.value })}
            className="md:col-span-4 border border-obsidian px-3 py-2 text-sm"
          />
          <select
            value={newTab.location}
            onChange={(e) => setNewTab({ ...newTab, location: e.target.value as TabLocation })}
            className="md:col-span-2 border border-obsidian px-3 py-2 text-xs"
          >
            <option value="header">Header</option>
            <option value="footer">Footer</option>
            <option value="both">Both</option>
          </select>
          <select
            onChange={(e) => {
              if (!e.target.value) return;
              const [label, href] = e.target.value.split("|");
              setNewTab({ ...newTab, label, href });
            }}
            defaultValue=""
            className="md:col-span-2 border border-obsidian px-2 py-2 text-xs"
          >
            <option value="">Quick pick…</option>
            {categories.map((c) => (
              <option key={c.id} value={`${c.shortName}|/catalog/${c.slug}`}>{c.shortName}</option>
            ))}
            {pages.map((p) => (
              <option key={p.id} value={`${p.title}|/${p.slug === "solutions" || p.slug === "services" ? p.slug : `pages/${p.slug}`}`}>
                Page: {p.title}
              </option>
            ))}
          </select>
          <button type="submit" className="md:col-span-1 bg-obsidian text-on-dark px-3 py-2 text-xs flex items-center justify-center gap-1 cursor-pointer">
            <Plus className="w-4 h-4" /> Add
          </button>
        </form>

        <div className="bg-surface border border-obsidian divide-y divide-steel-border">
          {tabs.map((tab, idx) => (
            <div key={tab.id} className="p-4 flex flex-wrap items-center gap-3 justify-between">
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <button type="button" onClick={() => moveTab(idx, -1)} className="p-0.5 hover:bg-concrete cursor-pointer" aria-label="Move up">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => moveTab(idx, 1)} className="p-0.5 hover:bg-concrete cursor-pointer" aria-label="Move down">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs text-steel-muted w-6">{idx + 1}.</span>
                <input
                  defaultValue={tab.label}
                  onBlur={(e) => e.target.value !== tab.label && updateTab(tab, { label: e.target.value })}
                  className="border border-steel-border focus:border-obsidian px-2.5 py-1 text-sm font-semibold w-36 outline-none"
                />
                <input
                  defaultValue={tab.href}
                  onBlur={(e) => e.target.value !== tab.href && updateTab(tab, { href: e.target.value })}
                  className="border border-steel-border focus:border-obsidian px-2.5 py-1 text-xs w-48 outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={tab.location}
                  onChange={(e) => updateTab(tab, { location: e.target.value as TabLocation })}
                  className="border border-obsidian px-2 py-1 text-xs"
                >
                  <option value="header">Header</option>
                  <option value="footer">Footer</option>
                  <option value="both">Both</option>
                </select>
                <button
                  type="button"
                  onClick={() => updateTab(tab, { visible: !tab.visible })}
                  className={`px-3 py-1 text-xs border cursor-pointer ${
                    tab.visible ? "bg-obsidian text-on-dark border-obsidian" : "bg-surface text-steel-muted border-steel-border"
                  }`}
                >
                  {tab.visible ? "Visible" : "Hidden"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteTab(tab.id)}
                  className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer"
                  aria-label="Delete tab"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Pages Manager */}
      <div className="space-y-4 border-t border-obsidian pt-8">
        <h2 className="text-xl font-bold">Custom Tab Pages ({pages.length})</h2>
        <form onSubmit={addPage} className="bg-surface border border-obsidian p-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input required placeholder="Page Title" value={newPage.title} onChange={(e) => setNewPage({ ...newPage, title: e.target.value })} className="border border-obsidian px-3 py-2 text-sm" />
            <input placeholder="Slug (auto if blank)" value={newPage.slug} onChange={(e) => setNewPage({ ...newPage, slug: e.target.value })} className="border border-obsidian px-3 py-2 text-sm" />
            <input placeholder="Kicker" value={newPage.kicker} onChange={(e) => setNewPage({ ...newPage, kicker: e.target.value })} className="border border-obsidian px-3 py-2 text-sm" />
          </div>
          <input placeholder="One-line summary" value={newPage.summary} onChange={(e) => setNewPage({ ...newPage, summary: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-sm" />
          <textarea rows={3} placeholder="Page body content..." value={newPage.body} onChange={(e) => setNewPage({ ...newPage, body: e.target.value })} className="w-full border border-obsidian px-3 py-2 text-sm" />
          <button type="submit" className="bg-obsidian text-on-dark px-5 py-2.5 text-xs cursor-pointer">
            Create Page
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pages.map((p) => (
            <div key={p.id} className="bg-surface border border-obsidian p-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-steel-muted">
                  /{p.slug === "solutions" || p.slug === "services" ? p.slug : `pages/${p.slug}`}
                </p>
                <h3 className="font-bold text-base mt-0.5">{p.title}</h3>
                <p className="text-xs text-steel-muted mt-1 line-clamp-2">{p.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => deletePage(p.id)}
                className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


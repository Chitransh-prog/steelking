"use client";

import React, { useState } from "react";
import { Edit2, Plus, Trash2, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";

export function CategoriesTab({
  categories,
  products,
  onReload,
  notify,
}: {
  categories: Category[];
  products: Product[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Partial<Category> | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setIsNew(true);
    setEditing({
      name: "",
      shortName: "",
      standardRef: "IS Standard",
      description: "",
      aeoSummary: "",
      image: "/images/prod-beam.jpg",
      darkImage: "/images/cat-structural.jpg",
      featuredInStrip: false,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.name?.trim()) return;
    const url = isNew
      ? "/api/admin/categories"
      : `/api/admin/categories/${editing.id}`;
    const method = isNew ? "POST" : "PATCH";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    if (res.ok) {
      notify(isNew ? "Category added." : "Category updated.");
      setEditing(null);
      await onReload();
    } else {
      const j = await res.json();
      notify(`Error: ${j.error}`);
    }
  };

  const handleDelete = async (cat: Category) => {
    if (!confirm(`Delete category "${cat.name}"?`)) return;
    const res = await fetch(`/api/admin/categories/${cat.id}`, { method: "DELETE" });
    const j = await res.json();
    if (!res.ok) notify(`Error: ${j.error}`);
    else {
      notify("Category deleted.");
      await onReload();
    }
  };

  const toggleStrip = async (cat: Category) => {
    await fetch(`/api/admin/categories/${cat.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featuredInStrip: !cat.featuredInStrip }),
    });
    await onReload();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Categories / Divisions ({categories.length})</h2>
          <p className="text-xs text-steel-muted">Toggle which 3 divisions appear in the dark hero feature strip.</p>
        </div>
        <button type="button" onClick={openNew} className="bg-obsidian text-on-dark px-5 py-2.5 text-xs flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" /> Add Division
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div key={cat.id} className="bg-surface border border-obsidian p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs text-steel-muted">{cat.standardRef}</span>
                  <button
                    type="button"
                    onClick={() => toggleStrip(cat)}
                    className={`px-2 py-0.5 text-xs border cursor-pointer ${
                      cat.featuredInStrip ? "bg-obsidian text-on-dark border-obsidian" : "bg-surface text-steel-muted border-steel-border"
                    }`}
                  >
                    {cat.featuredInStrip ? "Hero Strip" : "Standard"}
                  </button>
                </div>
                <h3 className="text-base font-bold mt-2">{cat.name}</h3>
                <p className="text-xs text-steel-muted mt-1">{count} products, /{cat.slug}</p>
                <p className="text-xs text-steel-body mt-2 line-clamp-2">{cat.aeoSummary}</p>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-steel-border">
                <button type="button" onClick={() => { setIsNew(false); setEditing({ ...cat }); }} className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => handleDelete(cat)} className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-surface border-2 border-obsidian w-full max-w-xl">
            <div className="bg-obsidian text-on-dark px-6 py-4 flex justify-between items-center">
              <h3 className="text-sm">{isNew ? "New Category" : `Edit: ${editing.name}`}</h3>
              <button type="button" onClick={() => setEditing(null)} className="cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Category Name" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="border border-obsidian px-3 py-2" />
                <input placeholder="Short Label (for strip)" value={editing.shortName || ""} onChange={(e) => setEditing({ ...editing, shortName: e.target.value })} className="border border-obsidian px-3 py-2" />
                <input placeholder="IS / ASTM Standard" value={editing.standardRef || ""} onChange={(e) => setEditing({ ...editing, standardRef: e.target.value })} className="border border-obsidian px-3 py-2" />
                <input placeholder="Light Image URL" value={editing.image || ""} onChange={(e) => setEditing({ ...editing, image: e.target.value })} className="border border-obsidian px-3 py-2 text-xs" />
              </div>
              <textarea rows={2} placeholder="Category description" value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
              <textarea rows={2} placeholder="AEO / AI Overview summary" value={editing.aeoSummary || ""} onChange={(e) => setEditing({ ...editing, aeoSummary: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setEditing(null)} className="border border-obsidian px-4 py-2 text-xs cursor-pointer">Cancel</button>
                <button type="submit" className="bg-obsidian text-on-dark px-5 py-2 text-xs cursor-pointer">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


"use client";

import React, { useState } from "react";
import { Edit2, Plus, Trash2, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { formatINR } from "@/lib/utils";

const IMAGE_PRESETS = [
  { label: "TMT Bars", value: "/images/prod-tmt.jpg" },
  { label: "Beams & Angles", value: "/images/prod-beam.jpg" },
  { label: "Plates & Sheets", value: "/images/prod-sheets.jpg" },
  { label: "Pipes & Tubes", value: "/images/prod-pipes.jpg" },
  { label: "Roofing & Aluminium", value: "/images/prod-roofing.jpg" },
  { label: "Fasteners & Bolts", value: "/images/prod-fasteners.jpg" },
  { label: "Cement & Aggregates", value: "/images/prod-cement.jpg" },
  { label: "Accessories & Welding", value: "/images/prod-accessories.jpg" },
];

export function ProductsTab({
  products,
  categories,
  onReload,
  notify,
}: {
  products: Product[];
  categories: Category[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [bulkCat, setBulkCat] = useState("all");
  const [bulkPercent, setBulkPercent] = useState("2");

  const filtered = products.filter((p) => {
    if (catFilter !== "all" && p.categoryId !== catFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.grade.toLowerCase().includes(q) ||
      p.hsnCode.toLowerCase().includes(q)
    );
  });

  const openNew = () => {
    setIsNew(true);
    setEditing({
      name: "",
      categoryId: categories[0]?.id || "tmt-bars",
      price: 55000,
      unit: "MT",
      minOrderQty: 1,
      gstRate: 18,
      hsnCode: "72142090",
      grade: "Fe-550D",
      standard: "IS 1786",
      brand: "Steel King",
      inStock: true,
      featured: false,
      image: "/images/prod-beam.jpg",
      shortDescription: "",
      description: "",
      aeoAnswer: "",
      applications: [],
      seoTitle: "",
      seoDescription: "",
    });
  };

  const openEdit = (p: Product) => {
    setIsNew(false);
    setEditing({ ...p });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.name?.trim()) return;
    setSaving(true);
    try {
      const url = isNew
        ? "/api/admin/products"
        : `/api/admin/products/${editing.id}`;
      const method = isNew ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editing,
          price: Number(editing.price),
          gstRate: Number(editing.gstRate),
          minOrderQty: Number(editing.minOrderQty),
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        notify(`Error: ${j.error || "Failed"}`);
      } else {
        notify(isNew ? "Product created." : "Product updated.");
        setEditing(null);
        await onReload();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Product deleted.");
      await onReload();
    }
  };

  const toggleFlag = async (p: Product, field: "inStock" | "featured") => {
    const res = await fetch(`/api/admin/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !p[field] }),
    });
    if (res.ok) {
      await onReload();
    }
  };

  const runBulkPrice = async () => {
    const pct = Number(bulkPercent);
    if (Number.isNaN(pct) || pct === 0) return;
    const res = await fetch("/api/admin/products/bulk-price", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryId: bulkCat, percentChange: pct }),
    });
    const j = await res.json();
    if (res.ok) {
      notify(`Updated prices on ${j.updatedCount} products by ${pct > 0 ? "+" : ""}${pct}%.`);
      await onReload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Products Manager ({products.length})</h2>
          <p className="text-xs text-steel-muted">
            Manage SKUs, pricing, HSN/GST, technical grades, and per-product AEO/SEO snippets.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="bg-obsidian text-on-dark px-5 py-2.5 text-xs flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Bulk Price Utility */}
      <div className="bg-surface border border-obsidian p-4 flex flex-wrap items-center gap-3 text-xs">
        <span className="font-bold">Bulk Price Adjust:</span>
        <select
          value={bulkCat}
          onChange={(e) => setBulkCat(e.target.value)}
          className="border border-obsidian px-3 py-1.5"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input
          type="number"
          step="0.5"
          value={bulkPercent}
          onChange={(e) => setBulkPercent(e.target.value)}
          className="w-20 border border-obsidian px-2 py-1.5"
        />
        <span>%</span>
        <button
          type="button"
          onClick={runBulkPrice}
          className="bg-obsidian text-on-dark px-4 py-1.5 cursor-pointer"
        >
          Apply
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, SKU, grade, HSN..."
          className="md:col-span-8 bg-surface border border-obsidian px-4 py-2.5 text-sm outline-none"
        />
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="md:col-span-4 bg-surface border border-obsidian px-4 py-2.5 text-sm outline-none"
        >
          <option value="all">All Categories ({products.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-surface border border-obsidian overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[820px] text-sm">
          <thead className="bg-obsidian text-on-dark text-xs">
            <tr>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">SKU</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">GST/HSN</th>
              <th className="py-3 px-4">Stock</th>
              <th className="py-3 px-4">Featured</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-steel-border">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-concrete">
                <td className="py-2.5 px-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="w-9 h-9 object-cover border border-steel-border shrink-0" />
                    <div>
                      <p className="font-semibold leading-tight">{p.name}</p>
                      <p className="text-xs text-steel-muted">{p.grade}</p>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-xs">{p.sku}</td>
                <td className="py-2.5 px-4 text-xs">{p.categoryName}</td>
                <td className="py-2.5 px-4 font-bold text-xs whitespace-nowrap">
                  {formatINR(p.price)} / {p.unit}
                </td>
                <td className="py-2.5 px-4 text-xs">
                  {p.gstRate}%, {p.hsnCode}
                </td>
                <td className="py-2.5 px-4">
                  <button
                    type="button"
                    onClick={() => toggleFlag(p, "inStock")}
                    className={`px-2 py-1 text-xs border cursor-pointer ${
                      p.inStock
                        ? "bg-obsidian text-on-dark border-obsidian"
                        : "bg-surface text-steel-muted border-steel-border"
                    }`}
                  >
                    {p.inStock ? "In Stock" : "Out"}
                  </button>
                </td>
                <td className="py-2.5 px-4">
                  <button
                    type="button"
                    onClick={() => toggleFlag(p, "featured")}
                    className={`px-2 py-1 text-xs border cursor-pointer ${
                      p.featured
                        ? "bg-obsidian text-on-dark border-obsidian"
                        : "bg-surface text-steel-muted border-steel-border"
                    }`}
                  >
                    {p.featured ? "Yes" : "No"}
                  </button>
                </td>
                <td className="py-2.5 px-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark mr-1.5 cursor-pointer"
                    aria-label="Edit"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id, p.name)}
                    className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit/Create Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-surface border-2 border-obsidian w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="bg-obsidian text-on-dark px-6 py-4 flex items-center justify-between sticky top-0">
              <h3 className="text-sm">
                {isNew ? "Create Product" : `Edit Product: ${editing.name}`}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Product Name *</span>
                  <input required value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Category</span>
                  <select value={editing.categoryId || ""} onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })} className="w-full border border-obsidian px-3 py-2">
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Price (₹ INR) *</span>
                  <input required type="number" value={editing.price ?? 0} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Unit (MT, kg, bag, sq.ft...)</span>
                  <input required value={editing.unit || ""} onChange={(e) => setEditing({ ...editing, unit: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Grade</span>
                  <input value={editing.grade || ""} onChange={(e) => setEditing({ ...editing, grade: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Standard (IS/ASTM)</span>
                  <input value={editing.standard || ""} onChange={(e) => setEditing({ ...editing, standard: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">HSN Code</span>
                  <input value={editing.hsnCode || ""} onChange={(e) => setEditing({ ...editing, hsnCode: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">GST Rate (%)</span>
                  <input type="number" value={editing.gstRate ?? 18} onChange={(e) => setEditing({ ...editing, gstRate: Number(e.target.value) })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">MOQ</span>
                  <input type="number" value={editing.minOrderQty ?? 1} onChange={(e) => setEditing({ ...editing, minOrderQty: Number(e.target.value) })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">Image URL / Preset</span>
                  <div className="flex gap-2">
                    <input value={editing.image || ""} onChange={(e) => setEditing({ ...editing, image: e.target.value })} className="flex-1 border border-obsidian px-3 py-2 text-xs" />
                    <select onChange={(e) => e.target.value && setEditing({ ...editing, image: e.target.value })} defaultValue="" className="border border-obsidian px-2 text-xs">
                      <option value="">Preset</option>
                      {IMAGE_PRESETS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                    </select>
                  </div>
                </label>
              </div>

              <label className="space-y-1 block">
                <span className="text-xs text-steel-muted">Description</span>
                <textarea rows={3} value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs text-steel-muted">AEO / AI Overview Direct Answer</span>
                <textarea rows={2} value={editing.aeoAnswer || ""} onChange={(e) => setEditing({ ...editing, aeoAnswer: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">SEO Title</span>
                  <input value={editing.seoTitle || ""} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="text-xs text-steel-muted">SEO Meta Description</span>
                  <input value={editing.seoDescription || ""} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} className="w-full border border-obsidian px-3 py-2" />
                </label>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input type="checkbox" checked={Boolean(editing.inStock)} onChange={(e) => setEditing({ ...editing, inStock: e.target.checked })} className="w-4 h-4 accent-obsidian" />
                  In Stock
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input type="checkbox" checked={Boolean(editing.featured)} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} className="w-4 h-4 accent-obsidian" />
                  Featured on Home
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-steel-border">
                <button type="button" onClick={() => setEditing(null)} className="border border-obsidian px-5 py-2.5 text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="bg-obsidian text-on-dark px-6 py-2.5 text-xs cursor-pointer">
                  {saving ? "Saving…" : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


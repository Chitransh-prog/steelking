"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface CatalogBrowserProps {
  categories: Category[];
  products: Product[];
  initialCategorySlug?: string;
  initialQuery?: string;
}

export function CatalogBrowser({
  categories,
  products,
  initialCategorySlug = "all",
  initialQuery = "",
}: CatalogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "name">("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => {
        if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
        if (inStockOnly && !p.inStock) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.grade.toLowerCase().includes(q) ||
          p.standard.toLowerCase().includes(q) ||
          p.hsnCode.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sort === "price-asc") return a.price - b.price;
        if (sort === "price-desc") return b.price - a.price;
        if (sort === "name") return a.name.localeCompare(b.name);
        return Number(b.featured) - Number(a.featured);
      });
  }, [products, selectedCategory, query, sort, inStockOnly]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-10 md:py-14">
      {/* Toolbar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pb-8 border-b border-obsidian">
        <div className="lg:col-span-6 relative">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-steel-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by product, grade (Fe-550D, SS 304), IS code, HSN"
            aria-label="Filter catalog"
            className="w-full bg-surface border border-obsidian pl-11 pr-4 h-12 text-sm outline-none"
          />
        </div>
        <div className="lg:col-span-3">
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="w-full bg-surface border border-obsidian px-4 h-12 text-sm outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
        <label className="lg:col-span-3 flex items-center justify-between bg-surface border border-obsidian px-4 h-12 text-sm cursor-pointer">
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            In stock only
          </span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 accent-obsidian"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Category Sidebar */}
        <aside className="lg:col-span-3">
          <h2 className="text-xs font-medium text-steel-muted mb-3">
            Divisions ({categories.length})
          </h2>
          <div className="border-t border-l border-obsidian flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 text-left px-4 py-3 border-r border-b border-obsidian text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                selectedCategory === "all"
                  ? "bg-obsidian text-on-dark font-medium"
                  : "bg-surface text-obsidian hover:bg-concrete"
              }`}
            >
              <span>All products</span>
              <span className="tabular-nums text-xs opacity-75">{products.length}</span>
            </button>
            {categories.map((cat) => {
              const count = products.filter((p) => p.categoryId === cat.id).length;
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`shrink-0 text-left px-4 py-3 border-r border-b border-obsidian text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    active
                      ? "bg-obsidian text-on-dark font-medium"
                      : "bg-surface text-obsidian hover:bg-concrete"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="tabular-nums text-xs opacity-75">{count}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9 min-w-0">
          {activeCategoryObj && (
            <div className="bg-surface p-6 mb-6 border border-steel-border">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-xl font-bold">{activeCategoryObj.name}</h2>
                <Link
                  href={`/catalog/${activeCategoryObj.slug}`}
                  className="text-sm underline underline-offset-4"
                >
                  Dedicated page
                </Link>
              </div>
              <p className="text-sm text-steel-body leading-relaxed max-w-[68ch]">
                {activeCategoryObj.aeoSummary}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between mb-4 text-sm text-steel-muted">
            <span>
              Showing <strong className="text-obsidian tabular-nums">{filtered.length}</strong> materials
            </span>
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="underline underline-offset-4 text-obsidian cursor-pointer"
              >
                Clear search
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-surface border border-obsidian p-12 text-center">
              <p className="text-sm text-steel-muted">
                No products matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                  setInStockOnly(false);
                }}
                className="mt-4 bg-obsidian text-on-dark px-6 h-11 text-sm font-medium cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((product, idx) => (
                <div
                  key={product.id}
                  data-aos="fade-up"
                  data-aos-delay={String((idx % 3) * 40)}
                  className="min-w-0"
                >
                  <ProductCard product={product} priority={idx < 3} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import type { CompanyInfo, HeroContent, NavTab, Product } from "@/lib/types";
import { useCart } from "./CartContext";
import { formatINR } from "@/lib/utils";

interface SiteHeaderProps {
  company: CompanyInfo;
  hero: HeroContent;
  tabs: NavTab[];
  products: Pick<
    Product,
    "id" | "slug" | "name" | "categoryName" | "price" | "unit" | "grade" | "image"
  >[];
}

export function SiteHeader({ company, hero, tabs, products }: SiteHeaderProps) {
  const { totalCount, openCart } = useCart();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const headerTabs = tabs
    .filter((t) => t.visible && (t.location === "header" || t.location === "both"))
    .sort((a, b) => a.order - b.order);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.categoryName.toLowerCase().includes(trimmed) ||
            p.grade.toLowerCase().includes(trimmed)
        )
        .slice(0, 8)
    : products.slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(`/catalog${trimmed ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-concrete border-b border-steel-border">
        {hero.showAnnouncement && hero.announcementBar && (
          <div className="bg-obsidian text-on-dark px-4 md:px-10 py-1.5 flex items-center justify-between text-xs">
            <span className="truncate">{hero.announcementBar.replace(/·/g, ",")}</span>
            <Link
              href="/contact?type=quote"
              className="hidden sm:inline-block underline underline-offset-4 hover:text-on-dark-2 shrink-0 ml-4 whitespace-nowrap"
            >
              Request quote
            </Link>
          </div>
        )}

        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-16 grid grid-cols-3 items-center gap-2">
          {/* Left: Dynamic Navigation Tabs */}
          <nav aria-label="Primary navigation" className="flex items-center gap-5 lg:gap-7 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden p-1.5 -ml-1.5 text-obsidian hover:opacity-70 transition-opacity"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden md:flex items-center gap-6 lg:gap-7">
              {headerTabs.slice(0, 5).map((tab) => (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className="text-sm font-medium text-obsidian hover:underline underline-offset-4 whitespace-nowrap"
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Center: Full Folded-Steel Brand Logo */}
          <div className="flex justify-center">
            <Link
              href="/"
              aria-label={`${company.brandName} home`}
              className="inline-flex items-center hover:opacity-80 transition-opacity"
            >
              <img
                src="/images/logo-full.png"
                alt={company.brandName}
                className="h-9 sm:h-10 lg:h-11 w-auto max-w-[200px] sm:max-w-[230px] object-contain mix-blend-multiply"
              />
            </Link>
          </div>

          {/* Right: Utilities */}
          <div className="flex items-center justify-end gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 text-sm font-medium text-obsidian hover:opacity-65 transition-opacity cursor-pointer whitespace-nowrap"
              aria-label="Search catalog"
            >
              <Search className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={openCart}
              className="flex items-center gap-1.5 text-sm font-medium text-obsidian hover:opacity-65 transition-opacity cursor-pointer whitespace-nowrap"
              aria-label={`Open cart, ${totalCount} items`}
            >
              <ShoppingCart className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span className="tabular-nums">
                <span className="hidden sm:inline">Cart </span>({totalCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-obsidian/55 flex">
          <div className="w-80 max-w-[85vw] bg-concrete h-full border-r border-obsidian flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-steel-border">
              <img
                src="/images/logo-full.png"
                alt={company.brandName}
                className="h-8 w-auto object-contain mix-blend-multiply"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col divide-y divide-steel-border flex-1 overflow-y-auto">
              {headerTabs.map((tab) => (
                <Link
                  key={tab.id}
                  href={tab.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-5 py-4 text-base font-medium hover:bg-obsidian hover:text-on-dark transition-colors"
                >
                  {tab.label}
                </Link>
              ))}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="px-5 py-4 text-base font-medium hover:bg-obsidian hover:text-on-dark transition-colors"
              >
                About
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileOpen(false)}
                className="px-5 py-4 text-base font-medium hover:bg-obsidian hover:text-on-dark transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="px-5 py-4 text-base font-medium hover:bg-obsidian hover:text-on-dark transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/60 flex items-start justify-center pt-16 px-4"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search catalog"
        >
          <div
            className="w-full max-w-2xl bg-surface border border-obsidian"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center border-b border-obsidian px-4"
            >
              <Search className="w-5 h-5 text-obsidian shrink-0" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search TMT bars, ISMB beams, SS 304, OPC 53 cement, fasteners"
                aria-label="Search products"
                className="w-full px-3 py-4 text-base outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-2 hover:opacity-60 transition-opacity"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
            <div className="max-h-[60vh] overflow-y-auto divide-y divide-steel-border">
              {matches.length === 0 ? (
                <div className="p-6 text-sm text-steel-muted">
                  No matching materials found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                matches.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-concrete transition-colors"
                  >
                    <img
                      src={p.image}
                      alt=""
                      className="w-12 h-12 object-cover border border-steel-border bg-surface shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-obsidian truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-steel-muted truncate">
                        {p.categoryName}, {p.grade}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold tabular-nums text-obsidian">
                        {formatINR(p.price)}
                      </p>
                      <p className="text-xs text-steel-muted">per {p.unit}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
            <div className="bg-obsidian text-on-dark px-4 py-3 flex items-center justify-between text-xs">
              <span className="tabular-nums">
                {products.length} indexed materials across 15 divisions
              </span>
              <button
                type="button"
                onClick={handleSearchSubmit}
                className="underline underline-offset-4 cursor-pointer"
              >
                View all results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

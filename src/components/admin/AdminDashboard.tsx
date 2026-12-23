"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  ClipboardList,
  ExternalLink,
  FolderTree,
  Globe,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Package,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import type {
  Category,
  CompanyInfo,
  CustomPage,
  FAQItem,
  HeroContent,
  NavTab,
  OrderInquiry,
  Product,
  SeoConfig,
} from "@/lib/types";
import { formatINR } from "@/lib/utils";
import { ProductsTab } from "./ProductsTab";
import { CategoriesTab } from "./CategoriesTab";
import { TabsAndPagesTab } from "./TabsAndPagesTab";
import { CompanyTab, SeoTab, SiteContentTab } from "./ContentTabs";
import { OrdersTab, SecurityTab } from "./OrdersAndSecurityTabs";

type SectionKey =
  | "overview"
  | "products"
  | "categories"
  | "tabs"
  | "content"
  | "company"
  | "seo"
  | "orders"
  | "security";

interface OverviewResponse {
  session: {
    id: string;
    email: string;
    name: string;
    role: string;
    iss?: string;
    aud?: string | string[];
    iat?: number;
    exp?: number;
  };
  stats: {
    totalProducts: number;
    inStockProducts: number;
    featuredProducts: number;
    totalCategories: number;
    visibleTabs: number;
    totalOrders: number;
    pendingOrders: number;
    pipelineValue: number;
    seoScore: number;
  };
  data: {
    company: CompanyInfo;
    seo: SeoConfig;
    hero: HeroContent;
    tabs: NavTab[];
    categories: Category[];
    products: Product[];
    pages: CustomPage[];
    faqs: FAQItem[];
    orders: OrderInquiry[];
    admins: { id: string; email: string; name: string; role: string; createdAt: string }[];
  };
}

const NAV_ITEMS: { key: SectionKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "categories", label: "Divisions", icon: FolderTree },
  { key: "tabs", label: "Tabs & Pages", icon: LayoutGrid },
  { key: "content", label: "Hero & FAQs", icon: SlidersHorizontal },
  { key: "company", label: "Company Info", icon: Building2 },
  { key: "seo", label: "SEO / GEO / AEO", icon: Globe },
  { key: "orders", label: "Orders & Quotes", icon: ClipboardList },
  { key: "security", label: "JWT & Users", icon: ShieldCheck },
];

export function AdminDashboard() {
  const router = useRouter();
  const [active, setActive] = useState<SectionKey>("overview");
  const [state, setState] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const loadData = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.status === 401) {
      router.replace("/admin/login");
      return;
    }
    const json = (await res.json()) as OverviewResponse;
    setState(json);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    try {
      sessionStorage.removeItem("steelking_jwt_preview");
    } catch {
      // ignore
    }
    router.push("/admin/login");
    router.refresh();
  };

  if (loading || !state) {
    return (
      <div className="min-h-screen bg-concrete flex items-center justify-center text-xs">
        Verifying JWT session…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-concrete flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-obsidian text-on-dark shrink-0 flex flex-col lg:min-h-screen lg:sticky lg:top-0 lg:h-screen">
        <div className="px-6 py-5 border-b border-steel-dark space-y-2">
          <img
            src="/images/logo-full.png"
            alt={state.data.company.brandName}
            className="h-7 w-auto object-contain invert mix-blend-screen"
          />
          <p className="text-xs text-steel-muted-dark">
            Admin console, JWT
          </p>
        </div>

        <nav className="flex lg:flex-col overflow-x-auto lg:overflow-y-auto flex-1 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActive(item.key)}
                className={`shrink-0 flex items-center gap-3 px-6 py-3 text-xs text-left transition-colors cursor-pointer ${
                  isActive
                    ? "bg-surface text-obsidian font-semibold"
                    : "text-on-dark-2 hover:bg-graphite hover:text-on-dark"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-steel-dark space-y-2 text-xs">
          <div className="px-2 pb-2 text-steel-muted-dark truncate">
            {state.session.email}
          </div>
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 border border-steel-dark py-2 hover:bg-surface hover:text-obsidian transition-colors"
          >
            Live Site <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-graphite py-2 hover:bg-surface hover:text-obsidian transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8 lg:p-10 min-w-0">
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-obsidian text-on-dark border-2 border-on-dark px-5 py-3 text-xs">
            {toast}
          </div>
        )}

        {active === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-obsidian pb-5">
              <div>
                <p className="text-xs text-steel-muted">
                  Command Center
                </p>
                <h1 className="text-3xl font-bold mt-1">Dashboard Overview</h1>
              </div>
              <span className="bg-obsidian text-on-dark px-3 py-1.5 text-xs">
                SEO/AEO Score: {state.stats.seoScore}%
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-obsidian">
              {[
                { label: "Total Products", value: String(state.stats.totalProducts), sub: `${state.stats.inStockProducts} in stock` },
                { label: "Divisions", value: String(state.stats.totalCategories), sub: `${state.stats.visibleTabs} visible nav tabs` },
                { label: "Orders & Quotes", value: String(state.stats.totalOrders), sub: `${state.stats.pendingOrders} pending` },
                { label: "Pipeline Value", value: formatINR(state.stats.pipelineValue), sub: "incl. GST est." },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-surface border-r border-b border-obsidian p-6">
                  <p className="text-xs text-steel-muted">{kpi.label}</p>
                  <p className="text-2xl sm:text-3xl font-bold mt-2">{kpi.value}</p>
                  <p className="text-xs text-steel-muted mt-1">{kpi.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-surface border border-obsidian p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold">Recent Orders & Inquiries</h2>
                  <button type="button" onClick={() => setActive("orders")} className="text-xs underline cursor-pointer">
                    Manage all
                  </button>
                </div>
                <div className="divide-y divide-steel-border">
                  {state.data.orders.slice(0, 5).map((o) => (
                    <div key={o.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-semibold">{o.orderNumber}, {o.customerName}</p>
                        <p className="text-xs text-steel-muted">{o.city}, {o.state}, {o.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold">{o.grandTotal > 0 ? formatINR(o.grandTotal) : "BOQ"}</p>
                        <span className="text-xs px-1.5 py-0.5 border border-obsidian">{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface border border-obsidian p-6 space-y-3">
                <h2 className="text-base font-bold mb-2">Quick Actions</h2>
                {[
                  { label: "Add / Edit Products & Prices", key: "products" as SectionKey },
                  { label: "Configure Header & Footer Tabs", key: "tabs" as SectionKey },
                  { label: "Edit Hero, Banners & FAQs", key: "content" as SectionKey },
                  { label: "Update Company Info & Warehouses", key: "company" as SectionKey },
                  { label: "Tune SEO / GEO / llms.txt", key: "seo" as SectionKey },
                ].map((act) => (
                  <button
                    key={act.key}
                    type="button"
                    onClick={() => setActive(act.key)}
                    className="w-full text-left px-4 py-3 border border-obsidian text-xs hover:bg-obsidian hover:text-on-dark flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>{act.label}</span>
                    <span></span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {active === "products" && (
          <ProductsTab
            products={state.data.products}
            categories={state.data.categories}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "categories" && (
          <CategoriesTab
            categories={state.data.categories}
            products={state.data.products}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "tabs" && (
          <TabsAndPagesTab
            tabs={state.data.tabs}
            pages={state.data.pages}
            categories={state.data.categories}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "content" && (
          <SiteContentTab
            hero={state.data.hero}
            faqs={state.data.faqs}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "company" && (
          <CompanyTab
            company={state.data.company}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "seo" && (
          <SeoTab
            seo={state.data.seo}
            seoScore={state.stats.seoScore}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "orders" && (
          <OrdersTab
            orders={state.data.orders}
            onReload={loadData}
            notify={notify}
          />
        )}

        {active === "security" && (
          <SecurityTab
            session={state.session}
            admins={state.data.admins}
            onReload={loadData}
            notify={notify}
          />
        )}
      </main>
    </div>
  );
}


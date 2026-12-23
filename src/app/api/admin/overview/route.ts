import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { session, error } = await requireAdmin(request);
  if (error) return error;

  const store = readStore();
  const safeAdmins = store.admins.map(({ passwordHash: _pw, ...rest }) => {
    void _pw;
    return rest;
  });

  const seoChecks = [
    Boolean(store.seo.defaultTitle && store.seo.defaultTitle.length >= 25),
    Boolean(store.seo.defaultDescription && store.seo.defaultDescription.length >= 80),
    store.seo.robotsAllowAiCrawlers,
    Boolean(store.seo.llmsSummary && store.seo.llmsSummary.length >= 60),
    store.faqs.length >= 4,
    store.products.every((p) => Boolean(p.seoTitle && p.seoDescription && p.aeoAnswer)),
    Boolean(store.company.gstin && store.company.addressLine1 && store.company.phone),
  ];
  const seoScore = Math.round(
    (seoChecks.filter(Boolean).length / seoChecks.length) * 100
  );

  return NextResponse.json({
    session: {
      id: session.sub,
      email: session.email,
      name: session.name,
      role: session.role,
      iss: session.iss,
      aud: session.aud,
      iat: session.iat,
      exp: session.exp,
    },
    stats: {
      totalProducts: store.products.length,
      inStockProducts: store.products.filter((p) => p.inStock).length,
      featuredProducts: store.products.filter((p) => p.featured).length,
      totalCategories: store.categories.length,
      visibleTabs: store.tabs.filter((t) => t.visible).length,
      totalOrders: store.orders.length,
      pendingOrders: store.orders.filter((o) => o.status === "Pending").length,
      pipelineValue: store.orders.reduce((acc, o) => acc + o.grandTotal, 0),
      seoScore,
    },
    data: {
      version: store.version,
      updatedAt: store.updatedAt,
      company: store.company,
      seo: store.seo,
      hero: store.hero,
      tabs: [...store.tabs].sort((a, b) => a.order - b.order),
      categories: [...store.categories].sort((a, b) => a.order - b.order),
      products: store.products,
      pages: store.pages,
      faqs: [...store.faqs].sort((a, b) => a.order - b.order),
      orders: store.orders,
      admins: safeAdmins,
    },
  });
}


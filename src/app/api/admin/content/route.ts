import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";
import type { CompanyInfo, FAQItem, HeroContent, SeoConfig } from "@/lib/types";

export async function PATCH(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  try {
    const body = (await request.json()) as {
      company?: Partial<CompanyInfo>;
      hero?: Partial<HeroContent>;
      seo?: Partial<SeoConfig>;
      faqs?: FAQItem[];
    };

    const next = updateStore((draft) => {
      if (body.company) {
        draft.company = { ...draft.company, ...body.company };
      }
      if (body.hero) {
        draft.hero = { ...draft.hero, ...body.hero };
      }
      if (body.seo) {
        draft.seo = { ...draft.seo, ...body.seo };
      }
      if (Array.isArray(body.faqs)) {
        draft.faqs = body.faqs.map((faq, idx) => ({ ...faq, order: idx + 1 }));
      }
    });

    return NextResponse.json({
      ok: true,
      company: next.company,
      hero: next.hero,
      seo: next.seo,
      faqs: next.faqs,
    });
  } catch {
    return NextResponse.json({ error: "Failed to update site content." }, { status: 500 });
  }
}


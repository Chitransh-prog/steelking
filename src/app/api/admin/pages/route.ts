import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { readStore, updateStore } from "@/lib/store";
import { generateId, slugify } from "@/lib/utils";
import type { CustomPage } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  return NextResponse.json({ pages: readStore().pages });
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const body = (await request.json()) as Partial<CustomPage>;
  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Page title is required." }, { status: 400 });
  }
  let created: CustomPage | null = null;
  updateStore((draft) => {
    const slug = slugify(body.slug || body.title!);
    const uniqueSlug = draft.pages.some((p) => p.slug === slug)
      ? `${slug}-${Date.now().toString(36).slice(-3)}`
      : slug;
    created = {
      id: generateId("page"),
      slug: uniqueSlug,
      title: body.title!.trim(),
      kicker: body.kicker?.trim() || "STEEL KING",
      summary: body.summary?.trim() || "",
      body: body.body || "",
      highlights: body.highlights || [],
      published: body.published ?? true,
      seoTitle: body.seoTitle || `${body.title!.trim()} | Steel King`,
      seoDescription: body.seoDescription || body.summary?.slice(0, 158) || "",
      updatedAt: new Date().toISOString(),
    };
    draft.pages.push(created);
  });
  return NextResponse.json({ page: created }, { status: 201 });
}


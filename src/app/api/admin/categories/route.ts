import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { readStore, updateStore } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { Category } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  return NextResponse.json({ categories: readStore().categories });
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  try {
    const body = (await request.json()) as Partial<Category>;
    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Category name is required." }, { status: 400 });
    }
    let created: Category | null = null;
    updateStore((draft) => {
      const slug = slugify(body.slug || body.name!);
      const uniqueSlug = draft.categories.some((c) => c.id === slug)
        ? `${slug}-${Date.now().toString(36).slice(-3)}`
        : slug;
      created = {
        id: uniqueSlug,
        slug: uniqueSlug,
        name: body.name!.trim(),
        shortName: body.shortName?.trim() || body.name!.trim(),
        description: body.description?.trim() || "",
        aeoSummary: body.aeoSummary?.trim() || body.description?.trim() || "",
        image: body.image || "/images/prod-beam.jpg",
        darkImage: body.darkImage || "/images/cat-structural.jpg",
        featuredInStrip: Boolean(body.featuredInStrip),
        order: draft.categories.length + 1,
        standardRef: body.standardRef || "IS Standard",
        seoTitle: body.seoTitle || `${body.name!.trim()} | Steel King`,
        seoDescription: body.seoDescription || body.description?.slice(0, 158) || "",
      };
      draft.categories.push(created);
    });
    return NextResponse.json({ category: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create category." }, { status: 500 });
  }
}


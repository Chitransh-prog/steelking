import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/require-admin";
import { readStore, updateStore } from "@/lib/store";
import { generateId, slugify } from "@/lib/utils";
import type { Product } from "@/lib/types";

const productSchema = z.object({
  name: z.string().min(2).max(160),
  sku: z.string().min(2).max(60).optional(),
  categoryId: z.string().min(1),
  price: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().optional().nullable(),
  unit: z.string().min(1).max(40),
  minOrderQty: z.number().positive().default(1),
  gstRate: z.number().min(0).max(40).default(18),
  hsnCode: z.string().max(20).default("72142090"),
  grade: z.string().max(80).default("IS Standard"),
  standard: z.string().max(80).default("IS 2062"),
  brand: z.string().max(80).default("Steel King"),
  inStock: z.boolean().default(true),
  featured: z.boolean().default(false),
  image: z.string().min(1).default("/images/prod-beam.jpg"),
  shortDescription: z.string().max(240).default(""),
  description: z.string().max(2000).default(""),
  aeoAnswer: z.string().max(600).default(""),
  applications: z.array(z.string()).default([]),
  specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  seoTitle: z.string().max(160).default(""),
  seoDescription: z.string().max(320).default(""),
  seoKeywords: z.array(z.string()).default([]),
});

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const store = readStore();
  return NextResponse.json({ products: store.products });
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid product data.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const input = parsed.data;
    let created: Product | null = null;
    updateStore((draft) => {
      const category = draft.categories.find((c) => c.id === input.categoryId);
      if (!category) throw new Error("CATEGORY_NOT_FOUND");
      const baseSlug = slugify(input.name);
      const uniqueSlug = draft.products.some((p) => p.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString(36).slice(-4)}`
        : baseSlug;
      const now = new Date().toISOString();
      created = {
        id: generateId("prod"),
        slug: uniqueSlug,
        sku: input.sku || `SK-${category.id.slice(0, 3).toUpperCase()}-${String(draft.products.length + 1).padStart(3, "0")}`,
        name: input.name,
        categoryId: category.id,
        categoryName: category.name,
        categorySlug: category.slug,
        price: input.price,
        compareAtPrice: input.compareAtPrice ?? undefined,
        unit: input.unit,
        minOrderQty: input.minOrderQty,
        gstRate: input.gstRate,
        hsnCode: input.hsnCode,
        grade: input.grade,
        standard: input.standard,
        brand: input.brand,
        inStock: input.inStock,
        featured: input.featured,
        image: input.image,
        shortDescription: input.shortDescription || `${input.grade} · ${input.standard} · HSN ${input.hsnCode}`,
        description: input.description || `${input.name} supplied by Steel King in ${input.grade} grade (${input.standard}).`,
        aeoAnswer: input.aeoAnswer || `${input.name} is available at ₹${input.price.toLocaleString("en-IN")} per ${input.unit} (${input.grade}, ${input.standard}, HSN ${input.hsnCode}, ${input.gstRate}% GST) from Steel King.`,
        applications: input.applications,
        specs: input.specs.length > 0 ? input.specs : [
          { label: "Grade", value: input.grade },
          { label: "Standard", value: input.standard },
          { label: "HSN Code", value: input.hsnCode },
          { label: "GST Rate", value: `${input.gstRate}%` },
        ],
        seoTitle: input.seoTitle || `${input.name} Price & Specs | Steel King`,
        seoDescription: input.seoDescription || `${input.name} at ₹${input.price.toLocaleString("en-IN")}/${input.unit}. ${input.grade}, ${input.standard}.`,
        seoKeywords: input.seoKeywords.length > 0 ? input.seoKeywords : [input.name.toLowerCase(), "steel king"],
        updatedAt: now,
      };
      draft.products.unshift(created);
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "CATEGORY_NOT_FOUND") {
      return NextResponse.json({ error: "Selected category not found." }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create product." }, { status: 500 });
  }
}


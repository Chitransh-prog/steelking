import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { readStore, updateStore } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { Product } from "@/lib/types";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const product = readStore().products.find((p) => p.id === id);
  if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;

  try {
    const body = (await request.json()) as Partial<Product>;
    let updated: Product | null = null;
    updateStore((draft) => {
      const idx = draft.products.findIndex((p) => p.id === id);
      if (idx === -1) return;
      const existing = draft.products[idx];
      const nextCategory = body.categoryId
        ? draft.categories.find((c) => c.id === body.categoryId) || null
        : null;

      updated = {
        ...existing,
        ...body,
        id: existing.id,
        slug: body.slug ? slugify(body.slug) : existing.slug,
        categoryId: nextCategory ? nextCategory.id : existing.categoryId,
        categoryName: nextCategory ? nextCategory.name : existing.categoryName,
        categorySlug: nextCategory ? nextCategory.slug : existing.categorySlug,
        price: typeof body.price === "number" ? body.price : existing.price,
        gstRate: typeof body.gstRate === "number" ? body.gstRate : existing.gstRate,
        minOrderQty: typeof body.minOrderQty === "number" ? body.minOrderQty : existing.minOrderQty,
        updatedAt: new Date().toISOString(),
      };
      draft.products[idx] = updated;
    });

    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    return NextResponse.json({ product: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;

  let removed = false;
  updateStore((draft) => {
    const before = draft.products.length;
    draft.products = draft.products.filter((p) => p.id !== id);
    removed = draft.products.length < before;
  });

  if (!removed) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}


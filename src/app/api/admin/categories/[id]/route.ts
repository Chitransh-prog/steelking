import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";
import type { Category } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const body = (await request.json()) as Partial<Category>;

  let updated: Category | null = null;
  updateStore((draft) => {
    const idx = draft.categories.findIndex((c) => c.id === id);
    if (idx === -1) return;
    updated = { ...draft.categories[idx], ...body, id };
    draft.categories[idx] = updated;
    if (body.name) {
      draft.products = draft.products.map((p) =>
        p.categoryId === id ? { ...p, categoryName: body.name! } : p
      );
    }
  });
  if (!updated) return NextResponse.json({ error: "Category not found." }, { status: 404 });
  return NextResponse.json({ category: updated });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;

  let blocked = false;
  let removed = false;
  updateStore((draft) => {
    if (draft.products.some((p) => p.categoryId === id)) {
      blocked = true;
      return;
    }
    const before = draft.categories.length;
    draft.categories = draft.categories.filter((c) => c.id !== id);
    removed = draft.categories.length < before;
  });

  if (blocked) {
    return NextResponse.json(
      { error: "Cannot delete category that still contains products. Move or delete its products first." },
      { status: 400 }
    );
  }
  if (!removed) return NextResponse.json({ error: "Category not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}


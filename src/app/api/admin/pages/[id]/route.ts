import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { CustomPage } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const body = (await request.json()) as Partial<CustomPage>;

  let updated: CustomPage | null = null;
  updateStore((draft) => {
    const idx = draft.pages.findIndex((p) => p.id === id);
    if (idx === -1) return;
    updated = {
      ...draft.pages[idx],
      ...body,
      id,
      slug: body.slug ? slugify(body.slug) : draft.pages[idx].slug,
      updatedAt: new Date().toISOString(),
    };
    draft.pages[idx] = updated;
  });
  if (!updated) return NextResponse.json({ error: "Page not found." }, { status: 404 });
  return NextResponse.json({ page: updated });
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
    const before = draft.pages.length;
    draft.pages = draft.pages.filter((p) => p.id !== id);
    removed = draft.pages.length < before;
  });
  if (!removed) return NextResponse.json({ error: "Page not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}


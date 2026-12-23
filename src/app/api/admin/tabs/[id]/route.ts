import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";
import type { NavTab } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const body = (await request.json()) as Partial<NavTab>;

  let updated: NavTab | null = null;
  updateStore((draft) => {
    const idx = draft.tabs.findIndex((t) => t.id === id);
    if (idx === -1) return;
    updated = { ...draft.tabs[idx], ...body, id };
    draft.tabs[idx] = updated;
  });
  if (!updated) return NextResponse.json({ error: "Tab not found." }, { status: 404 });
  return NextResponse.json({ tab: updated });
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
    const before = draft.tabs.length;
    draft.tabs = draft.tabs.filter((t) => t.id !== id);
    removed = draft.tabs.length < before;
  });
  if (!removed) return NextResponse.json({ error: "Tab not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}


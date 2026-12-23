import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";
import type { OrderStatus } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const body = (await request.json()) as { status?: OrderStatus; adminNotes?: string };

  let updated = null;
  updateStore((draft) => {
    const idx = draft.orders.findIndex((o) => o.id === id);
    if (idx === -1) return;
    updated = {
      ...draft.orders[idx],
      ...(body.status ? { status: body.status } : {}),
      ...(typeof body.adminNotes === "string" ? { adminNotes: body.adminNotes } : {}),
      updatedAt: new Date().toISOString(),
    };
    draft.orders[idx] = updated;
  });
  if (!updated) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  return NextResponse.json({ order: updated });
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
    const before = draft.orders.length;
    draft.orders = draft.orders.filter((o) => o.id !== id);
    removed = draft.orders.length < before;
  });
  if (!removed) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}


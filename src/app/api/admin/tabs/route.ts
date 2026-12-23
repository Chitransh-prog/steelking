import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { readStore, updateStore } from "@/lib/store";
import { generateId } from "@/lib/utils";
import type { NavTab } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const tabs = [...readStore().tabs].sort((a, b) => a.order - b.order);
  return NextResponse.json({ tabs });
}

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const body = (await request.json()) as Partial<NavTab>;
  if (!body.label?.trim() || !body.href?.trim()) {
    return NextResponse.json({ error: "Label and href are required." }, { status: 400 });
  }
  let created: NavTab | null = null;
  updateStore((draft) => {
    created = {
      id: generateId("tab"),
      label: body.label!.trim(),
      href: body.href!.trim(),
      location: body.location || "header",
      type: body.type || "route",
      visible: body.visible ?? true,
      order: body.order ?? draft.tabs.length + 1,
      pageSlug: body.pageSlug,
      description: body.description,
    };
    draft.tabs.push(created);
  });
  return NextResponse.json({ tab: created }, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;
  const body = (await request.json()) as { tabs: NavTab[] };
  if (!Array.isArray(body.tabs)) {
    return NextResponse.json({ error: "tabs array required." }, { status: 400 });
  }
  updateStore((draft) => {
    draft.tabs = body.tabs.map((tab, idx) => ({ ...tab, order: idx + 1 }));
  });
  return NextResponse.json({ ok: true });
}


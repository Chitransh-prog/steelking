import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";

export async function POST(request: NextRequest) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  const body = (await request.json()) as {
    categoryId?: string;
    percentChange: number;
  };
  if (typeof body.percentChange !== "number" || Number.isNaN(body.percentChange)) {
    return NextResponse.json({ error: "Valid percentChange required." }, { status: 400 });
  }
  const factor = 1 + body.percentChange / 100;
  let updatedCount = 0;

  updateStore((draft) => {
    draft.products = draft.products.map((product) => {
      if (body.categoryId && body.categoryId !== "all" && product.categoryId !== body.categoryId) {
        return product;
      }
      updatedCount += 1;
      const nextPrice = Math.max(1, Math.round(product.price * factor));
      return { ...product, price: nextPrice, updatedAt: new Date().toISOString() };
    });
  });

  return NextResponse.json({ ok: true, updatedCount });
}


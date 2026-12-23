import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { readStore, updateStore } from "@/lib/store";
import { generateId } from "@/lib/utils";
import type { OrderInquiry, OrderItem } from "@/lib/types";

const orderItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().positive(),
});

const orderSchema = z.object({
  type: z.enum(["order", "quote"]).default("quote"),
  customerName: z.string().min(2).max(120),
  companyName: z.string().max(150).optional(),
  email: z.string().email(),
  phone: z.string().min(7).max(24),
  gstNumber: z.string().max(25).optional(),
  deliveryAddress: z.string().min(4).max(300),
  city: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  notes: z.string().max(1000).optional(),
  items: z.array(orderItemSchema).default([]),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order/inquiry payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const store = readStore();
    const verifiedItems: OrderItem[] = [];
    let subtotal = 0;
    let gstTotal = 0;

    for (const item of parsed.data.items) {
      const product = store.products.find((p) => p.id === item.productId);
      if (!product) continue;
      const lineTotal = product.price * item.quantity;
      const lineGst = Math.round((lineTotal * product.gstRate) / 100);
      subtotal += lineTotal;
      gstTotal += lineGst;
      verifiedItems.push({
        productId: product.id,
        productSlug: product.slug,
        name: product.name,
        sku: product.sku,
        unit: product.unit,
        price: product.price,
        gstRate: product.gstRate,
        quantity: item.quantity,
      });
    }

    const now = new Date().toISOString();
    const seq = 1001 + store.orders.length;
    const newOrder: OrderInquiry = {
      id: generateId("ord"),
      orderNumber: `SK-${new Date().getFullYear()}-${seq}`,
      type: parsed.data.type,
      customerName: parsed.data.customerName.trim(),
      companyName: parsed.data.companyName?.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      phone: parsed.data.phone.trim(),
      gstNumber: parsed.data.gstNumber?.trim().toUpperCase(),
      deliveryAddress: parsed.data.deliveryAddress.trim(),
      city: parsed.data.city.trim(),
      state: parsed.data.state.trim(),
      notes: parsed.data.notes?.trim(),
      items: verifiedItems,
      subtotal,
      gstTotal,
      grandTotal: subtotal + gstTotal,
      status: "Pending",
      createdAt: now,
      updatedAt: now,
    };

    updateStore((draft) => {
      draft.orders.unshift(newOrder);
    });

    return NextResponse.json({ ok: true, order: newOrder }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process order request." },
      { status: 500 }
    );
  }
}


"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";
import { formatINR } from "@/lib/utils";

export function AddToCartBox({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(product.minOrderQty || 1);

  const lineSubtotal = product.price * qty;
  const lineGst = Math.round((lineSubtotal * product.gstRate) / 100);

  return (
    <div className="bg-surface border border-obsidian p-6 space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-steel-border pb-4">
        <div>
          <p className="text-xs text-steel-muted">Ex-yard rate, excluding GST</p>
          <p className="text-3xl font-bold font-mono tabular-nums text-obsidian mt-1">
            {formatINR(product.price)}
          </p>
          <p className="text-xs text-steel-muted mt-1">
            per {product.unit}, HSN {product.hsnCode}, plus {product.gstRate}% GST
          </p>
        </div>
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <div className="text-right">
            <span className="text-xs tabular-nums line-through text-steel-muted block">
              {formatINR(product.compareAtPrice)}
            </span>
            <span className="inline-block bg-obsidian text-on-dark text-xs px-2.5 py-0.5 mt-1 tabular-nums">
              Save {formatINR(product.compareAtPrice - product.price)}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="product-qty" className="text-xs text-steel-muted block">
          Quantity ({product.unit}), minimum order {product.minOrderQty}
        </label>
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center border border-obsidian">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-11 h-11 flex items-center justify-center hover:bg-concrete transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              id="product-qty"
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 h-11 text-center tabular-nums font-semibold text-sm outline-none border-x border-obsidian bg-transparent"
            />
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-11 h-11 flex items-center justify-center hover:bg-concrete transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 text-right">
            <p className="text-xs text-steel-muted">Estimated total incl. GST</p>
            <p className="text-base font-bold tabular-nums">{formatINR(lineSubtotal + lineGst)}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="button"
          onClick={() =>
            addItem(
              {
                productId: product.id,
                slug: product.slug,
                name: product.name,
                sku: product.sku,
                price: product.price,
                unit: product.unit,
                gstRate: product.gstRate,
                minOrderQty: product.minOrderQty,
                image: product.image,
              },
              qty
            )
          }
          className="flex-1 bg-obsidian text-on-dark h-12 text-sm font-medium flex items-center justify-center gap-2 hover:bg-graphite transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" aria-hidden="true" />
          Add to cart
        </button>
        <Link
          href={`/contact?type=quote&product=${encodeURIComponent(product.name)}`}
          className="flex-1 border border-obsidian text-obsidian h-12 text-sm font-medium flex items-center justify-center hover:bg-concrete transition-colors"
        >
          Request bulk quote
        </Link>
      </div>
    </div>
  );
}

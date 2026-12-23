"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "./CartContext";
import { formatINR } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    subtotal,
    gstTotal,
    grandTotal,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-obsidian/55 flex justify-end">
      <div className="flex-1" onClick={closeCart} />
      <aside
        aria-label="Shopping cart"
        className="w-full max-w-md bg-surface h-full border-l border-obsidian flex flex-col"
      >
        <div className="px-6 h-16 border-b border-obsidian flex items-center justify-between bg-concrete">
          <h2 className="text-base font-semibold text-obsidian tabular-nums">
            Material cart ({items.length})
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 hover:opacity-60 transition-opacity cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-steel-border">
          {items.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-steel-muted mb-5">
                Your material cart is empty. Add steel, cement, or site supplies to request an order or quote.
              </p>
              <Link
                href="/catalog"
                onClick={closeCart}
                className="inline-flex items-center justify-center bg-obsidian text-on-dark px-6 h-11 text-sm font-medium hover:bg-graphite transition-colors"
              >
                Browse catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.productId} className="p-4 flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover border border-steel-border shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="text-sm font-semibold text-obsidian hover:underline underline-offset-4 truncate"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-steel-muted hover:text-obsidian transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-steel-muted tabular-nums mt-0.5">
                    {formatINR(item.price)} per {item.unit}, GST {item.gstRate}%
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-obsidian">
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-concrete transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-12 text-center text-xs tabular-nums font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-concrete transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-obsidian bg-concrete p-6 space-y-3">
            <div className="flex justify-between text-sm text-steel-muted tabular-nums">
              <span>Subtotal (ex-yard)</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-steel-muted tabular-nums">
              <span>Estimated GST</span>
              <span>{formatINR(gstTotal)}</span>
            </div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-steel-border tabular-nums">
              <span>Estimated total</span>
              <span>{formatINR(grandTotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center w-full bg-obsidian text-on-dark h-12 text-sm font-medium hover:bg-graphite transition-colors mt-2"
            >
              Proceed to checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

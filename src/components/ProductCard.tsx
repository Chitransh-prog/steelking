"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";
import { formatINR } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col h-full bg-surface border border-steel-border hover:border-obsidian transition-colors duration-200">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-surface border-b border-steel-border block"
      >
        <img
          src={product.image}
          alt={`${product.name} in ${product.grade} grade`}
          className="w-full h-full object-cover"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
        {!product.inStock && (
          <span className="absolute top-3 left-3 bg-obsidian text-on-dark text-xs px-2.5 py-1">
            Made to order
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div>
          <p className="text-xs text-steel-muted mb-1 truncate">
            {product.grade}, {product.standard}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="text-base font-semibold text-obsidian leading-snug hover:underline underline-offset-4 line-clamp-1"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-end justify-between gap-2 pt-1">
          <div>
            <p className="text-base font-bold tabular-nums text-obsidian">
              {formatINR(product.price)}
            </p>
            <p className="text-xs text-steel-muted">
              per {product.unit}, plus {product.gstRate}% GST
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              addItem({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                sku: product.sku,
                price: product.price,
                unit: product.unit,
                gstRate: product.gstRate,
                minOrderQty: product.minOrderQty,
                image: product.image,
              })
            }
            aria-label={`Add ${product.name} to cart`}
            title="Add to cart"
            className="w-10 h-10 bg-obsidian text-on-dark flex items-center justify-center hover:bg-graphite transition-colors shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

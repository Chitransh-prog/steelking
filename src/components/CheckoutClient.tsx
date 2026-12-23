"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "./CartContext";
import { formatINR } from "@/lib/utils";

export function CheckoutClient() {
  const { items, subtotal, gstTotal, grandTotal, clearCart } = useCart();
  const [form, setForm] = useState({
    type: "order" as "order" | "quote",
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    gstNumber: "",
    deliveryAddress: "",
    city: "",
    state: "Maharashtra",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Unable to place order.");
      } else {
        setConfirmed(json.order.orderNumber);
        clearCart();
      }
    } catch {
      setError("Network error while submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <div className="max-w-xl mx-auto bg-surface border border-obsidian p-10 text-center space-y-4">
        <CheckCircle2 className="w-11 h-11 mx-auto text-obsidian" aria-hidden="true" />
        <h2 className="text-2xl font-bold">Order inquiry submitted</h2>
        <p className="text-sm bg-concrete inline-block px-4 py-2 border border-obsidian">
          Reference <span className="font-mono font-semibold">{confirmed}</span>
        </p>
        <p className="text-sm text-steel-body">
          Our sales desk will confirm freight charges and dispatch timing shortly.
        </p>
        <Link
          href="/catalog"
          className="inline-flex items-center justify-center bg-obsidian text-on-dark px-7 h-11 text-sm font-medium"
        >
          Continue browsing
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto bg-surface border border-obsidian p-10 text-center space-y-4">
        <p className="text-base font-semibold">Your cart is empty.</p>
        <Link
          href="/catalog"
          className="inline-flex items-center justify-center bg-obsidian text-on-dark px-7 h-11 text-sm font-medium"
        >
          Explore catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 bg-surface border border-obsidian p-6 md:p-8 space-y-4"
      >
        <div className="flex gap-2 border-b border-steel-border pb-4">
          {(["order", "quote"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setForm({ ...form, type: t })}
              className={`px-4 h-11 text-sm font-medium border border-obsidian cursor-pointer transition-colors ${
                form.type === t ? "bg-obsidian text-on-dark" : "bg-surface text-obsidian"
              }`}
            >
              {t === "order" ? "Direct order request" : "Formal GST quote"}
            </button>
          ))}
        </div>

        {error && (
          <div role="alert" className="bg-obsidian text-on-dark px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            aria-label="Contact name"
            placeholder="Contact name"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
          <input
            aria-label="Company name"
            placeholder="Company name"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
          <input
            required
            type="email"
            aria-label="Email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
          <input
            required
            aria-label="Phone or WhatsApp"
            placeholder="Phone or WhatsApp"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
          <input
            aria-label="GSTIN (optional)"
            placeholder="GSTIN (optional)"
            value={form.gstNumber}
            onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm font-mono outline-none"
          />
          <input
            required
            aria-label="City"
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            required
            aria-label="Delivery site address"
            placeholder="Delivery site address"
            value={form.deliveryAddress}
            onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
          <input
            required
            aria-label="State"
            placeholder="State"
            value={form.state}
            onChange={(e) => setForm({ ...form, state: e.target.value })}
            className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
          />
        </div>
        <textarea
          rows={3}
          aria-label="Special instructions"
          placeholder="Special instructions (unloading crane, MTC requirement, preferred delivery window)"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full border border-obsidian bg-transparent px-4 py-3 text-sm outline-none"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-obsidian text-on-dark h-12 text-sm font-medium hover:bg-graphite transition-colors disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer tabular-nums"
        >
          {submitting
            ? "Submitting"
            : `Submit ${form.type === "order" ? "order" : "quote"} (${formatINR(grandTotal)})`}
        </button>
      </form>

      <aside className="lg:col-span-5 bg-surface border border-obsidian p-6 space-y-4 self-start">
        <h2 className="text-base font-semibold pb-3 border-b border-steel-border tabular-nums">
          Order summary ({items.length})
        </h2>
        <div className="divide-y divide-steel-border">
          {items.map((item) => (
            <div key={item.productId} className="py-3 flex justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-steel-muted tabular-nums">
                  {item.quantity} {item.unit} × {formatINR(item.price)}
                </p>
              </div>
              <span className="tabular-nums font-bold shrink-0">
                {formatINR(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-obsidian pt-4 space-y-2 tabular-nums text-sm">
          <div className="flex justify-between text-steel-muted">
            <span>Subtotal (ex-yard)</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-steel-muted">
            <span>Estimated GST</span>
            <span>{formatINR(gstTotal)}</span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t border-steel-border">
            <span>Total incl. GST</span>
            <span>{formatINR(grandTotal)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

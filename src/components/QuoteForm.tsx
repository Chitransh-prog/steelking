"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function QuoteForm({ defaultProduct }: { defaultProduct?: string }) {
  const [form, setForm] = useState({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    gstNumber: "",
    deliveryAddress: "",
    city: "",
    state: "Maharashtra",
    notes: defaultProduct ? `Quote inquiry for: ${defaultProduct}` : "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "quote", items: [] }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to submit inquiry.");
      } else {
        setOrderNumber(json.order.orderNumber);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderNumber) {
    return (
      <div className="bg-surface border border-obsidian p-8 space-y-4">
        <CheckCircle2 className="w-9 h-9 text-obsidian" aria-hidden="true" />
        <h2 className="text-2xl font-bold">Inquiry logged</h2>
        <p className="text-sm text-steel-body">
          Reference number: <strong className="font-mono text-obsidian">{orderNumber}</strong>
        </p>
        <p className="text-sm text-steel-body max-w-[54ch]">
          Our commercial desk will send an itemized ex-yard quote, freight estimate, and GST breakdown within two business hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-obsidian p-6 md:p-8 space-y-4">
      <h2 className="text-xl font-bold pb-3 border-b border-steel-border">
        Request a project quote
      </h2>
      {error && (
        <div role="alert" className="bg-obsidian text-on-dark px-4 py-3 text-sm">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          aria-label="Full name"
          placeholder="Full name"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
        />
        <input
          aria-label="Company or contractor name"
          placeholder="Company or contractor name"
          value={form.companyName}
          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          className="border border-obsidian bg-transparent px-4 h-12 text-sm outline-none"
        />
        <input
          required
          type="email"
          aria-label="Email address"
          placeholder="Email address"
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
          aria-label="Site delivery address"
          placeholder="Site delivery address"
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
        rows={5}
        aria-label="BOQ items and quantities"
        placeholder="Paste your BOQ items, sizes, grades, and quantities (for example 15 MT Fe-550D TMT 12mm, 8 MT ISMB 250, 300 bags OPC 53)"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="w-full border border-obsidian bg-transparent px-4 py-3 text-sm outline-none"
      />
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-obsidian text-on-dark h-12 text-sm font-medium hover:bg-graphite transition-colors disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
      >
        {submitting ? "Submitting" : "Submit quote request"}
      </button>
    </form>
  );
}

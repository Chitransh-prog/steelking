"use client";

import React, { useState } from "react";
import { ShieldCheck, Trash2 } from "lucide-react";
import type { OrderInquiry, OrderStatus } from "@/lib/types";
import { formatINR } from "@/lib/utils";

const STATUSES: OrderStatus[] = [
  "Pending",
  "Quoted",
  "Confirmed",
  "Dispatched",
  "Completed",
  "Cancelled",
];

export function OrdersTab({
  orders,
  onReload,
  notify,
}: {
  orders: OrderInquiry[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filtered = orders.filter(
    (o) => filterStatus === "all" || o.status === filterStatus
  );

  const updateOrder = async (
    id: string,
    patch: { status?: OrderStatus; adminNotes?: string }
  ) => {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      notify("Order updated.");
      await onReload();
    }
  };

  const deleteOrder = async (id: string) => {
    if (!confirm("Delete this order/quote inquiry?")) return;
    const res = await fetch(`/api/admin/orders/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Order deleted.");
      await onReload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Orders & BOQ Quotes ({orders.length})</h2>
          <p className="text-xs text-steel-muted">Track inquiries, update status, and record freight/dispatch notes.</p>
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-surface border border-obsidian px-4 py-2 text-xs"
        >
          <option value="all">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-surface border border-obsidian p-8 text-sm text-steel-muted">No matching orders found.</div>
        ) : (
          filtered.map((o) => (
            <div key={o.id} className="bg-surface border border-obsidian p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-steel-border pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{o.orderNumber}</span>
                    <span className="bg-obsidian text-on-dark text-xs px-2 py-0.5">{o.type}</span>
                    {o.grandTotal > 0 && (
                      <span className="text-xs font-bold">{formatINR(o.grandTotal)}</span>
                    )}
                  </div>
                  <p className="text-sm font-semibold mt-1">
                    {o.customerName}{o.companyName ? `, ${o.companyName}` : ""}
                  </p>
                  <p className="text-xs text-steel-muted">
                    {o.phone}, {o.email}, {o.city}, {o.state}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={o.status}
                    onChange={(e) => updateOrder(o.id, { status: e.target.value as OrderStatus })}
                    className="border border-obsidian px-3 py-1.5 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteOrder(o.id)}
                    className="p-1.5 border border-obsidian hover:bg-obsidian hover:text-on-dark cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {o.items.length > 0 && (
                <div className="text-xs space-y-1">
                  {o.items.map((i) => (
                    <div key={`${o.id}-${i.productId}`} className="flex justify-between">
                      <span>{i.name} ({i.quantity} {i.unit} × {formatINR(i.price)})</span>
                      <span className="font-bold">{formatINR(i.price * i.quantity)}</span>
                    </div>
                  ))}
                </div>
              )}

              {o.notes && (
                <p className="text-xs bg-concrete p-3 border-l-2 border-obsidian">
                  <strong>Customer Notes:</strong> {o.notes}
                </p>
              )}

              <input
                defaultValue={o.adminNotes || ""}
                placeholder="Internal admin / freight / dispatch notes (saves on blur)..."
                onBlur={(e) =>
                  e.target.value !== (o.adminNotes || "") &&
                  updateOrder(o.id, { adminNotes: e.target.value })
                }
                className="w-full border border-steel-border focus:border-obsidian px-3 py-2 text-xs outline-none"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function SecurityTab({
  session,
  admins,
  onReload,
  notify,
}: {
  session: {
    id: string;
    email: string;
    name: string;
    role: string;
    iss?: string;
    aud?: string | string[];
    iat?: number;
    exp?: number;
  };
  admins: { id: string; email: string; name: string; role: string; createdAt: string }[];
  onReload: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [newUser, setNewUser] = useState({ name: "", email: "", newPassword: "", role: "editor" as "admin" | "editor" });

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "change-password", ...pwForm }),
    });
    const j = await res.json();
    if (!res.ok) notify(`Error: ${j.error}`);
    else {
      setPwForm({ currentPassword: "", newPassword: "" });
      notify("Password updated and hashed with bcrypt.");
    }
  };

  const addAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "add-admin", ...newUser }),
    });
    const j = await res.json();
    if (!res.ok) notify(`Error: ${j.error}`);
    else {
      setNewUser({ name: "", email: "", newPassword: "", role: "editor" });
      notify("Admin user added.");
      await onReload();
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-obsidian text-on-dark p-6 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6" />
          <h2 className="text-lg font-bold">Active JWT Session Claims</h2>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs border-t border-steel-dark pt-4">
          <div><dt className="text-steel-muted-dark">SUBJECT</dt><dd>{session.email}</dd></div>
          <div><dt className="text-steel-muted-dark">Role</dt><dd className="capitalize">{session.role}</dd></div>
          <div><dt className="text-steel-muted-dark">ALGORITHM</dt><dd>HS256 (JOSE)</dd></div>
          <div><dt className="text-steel-muted-dark">ISSUER</dt><dd>{session.iss || "steel-king-platform"}</dd></div>
          <div><dt className="text-steel-muted-dark">AUDIENCE</dt><dd>{String(session.aud || "steel-king-admin")}</dd></div>
          <div><dt className="text-steel-muted-dark">EXPIRES</dt><dd>{session.exp ? new Date(session.exp * 1000).toLocaleString() : "24h"}</dd></div>
        </dl>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={changePassword} className="bg-surface border border-obsidian p-6 space-y-4">
          <h3 className="text-base font-bold">Change Password</h3>
          <input required type="password" placeholder="Current Password" value={pwForm.currentPassword} onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })} className="w-full border border-obsidian px-3 py-2.5 text-sm" />
          <input required type="password" minLength={8} placeholder="New Password (min 8 chars)" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} className="w-full border border-obsidian px-3 py-2.5 text-sm" />
          <button type="submit" className="bg-obsidian text-on-dark px-5 py-2.5 text-xs cursor-pointer">
            Update Password
          </button>
        </form>

        <form onSubmit={addAdmin} className="bg-surface border border-obsidian p-6 space-y-4">
          <h3 className="text-base font-bold">Add Team Member</h3>
          <input required placeholder="Full Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} className="w-full border border-obsidian px-3 py-2.5 text-sm" />
          <input required type="email" placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} className="w-full border border-obsidian px-3 py-2.5 text-sm" />
          <div className="flex gap-3">
            <input required type="password" minLength={8} placeholder="Temp Password" value={newUser.newPassword} onChange={(e) => setNewUser({ ...newUser, newPassword: e.target.value })} className="flex-1 border border-obsidian px-3 py-2.5 text-sm" />
            <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value as "admin" | "editor" })} className="border border-obsidian px-3 py-2 text-xs">
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="bg-obsidian text-on-dark px-5 py-2.5 text-xs cursor-pointer">
            Create User
          </button>
        </form>
      </div>

      <div className="bg-surface border border-obsidian p-6">
        <h3 className="text-base font-bold mb-3">Authorized Accounts ({admins.length})</h3>
        <div className="divide-y divide-steel-border text-sm">
          {admins.map((a) => (
            <div key={a.id} className="py-2.5 flex items-center justify-between">
              <div>
                <p className="font-semibold">{a.name}</p>
                <p className="text-xs text-steel-muted">{a.email}</p>
              </div>
              <span className="bg-obsidian text-on-dark text-xs px-2.5 py-1">{a.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


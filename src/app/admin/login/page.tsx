"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Invalid credentials.");
      } else {
        if (json.token) {
          try {
            sessionStorage.setItem("steelking_jwt_preview", json.token);
          } catch {
            // ignore
          }
        }
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-concrete flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-surface border border-obsidian">
        <div className="bg-obsidian text-on-dark px-7 py-6 flex items-center justify-between">
          <div>
            <img
              src="/images/logo-full.png"
              alt="Steel King"
              className="h-8 w-auto object-contain invert mix-blend-screen"
            />
            <h1 className="text-xs text-steel-muted-dark mt-2 font-normal">Admin console sign in</h1>
          </div>
          <ShieldCheck className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
        </div>

        <form onSubmit={handleSubmit} className="p-7 space-y-5">
          <div>
            <label htmlFor="admin-email" className="text-xs text-steel-muted block mb-1.5">
              Admin email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@steelking.in"
              className="w-full border border-obsidian bg-transparent px-4 h-12 text-sm outline-none focus:bg-concrete"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="text-xs text-steel-muted block mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full border border-obsidian bg-transparent px-4 h-12 text-sm outline-none focus:bg-concrete"
            />
          </div>

          {error && (
            <div role="alert" className="bg-obsidian text-on-dark px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-obsidian text-on-dark h-12 text-sm font-medium flex items-center justify-center gap-2 hover:bg-graphite transition-colors disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            {loading ? "Signing in" : "Sign in"}
          </button>

          <p className="border-t border-steel-border pt-4 text-xs text-steel-muted">
            Secured with HS256 JWT (HttpOnly cookie and Bearer token). Credentials are configured in <code className="font-mono">.env.local</code>.
          </p>
        </form>
      </div>

      <Link
        href="/"
        className="mt-6 text-sm text-obsidian hover:underline underline-offset-4"
      >
        Back to storefront
      </Link>
    </div>
  );
}

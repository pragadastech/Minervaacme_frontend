"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { login, getMe } from "@/lib/api/admin";
import { useAuthStore } from "@/store/auth";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await login(form.get("email"), form.get("password"));
      const tokens = res.data;
      const me = await getMe(tokens.access_token);
      setSession({
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        user: me.data,
      });
      router.replace(searchParams.get("next") || "/admin/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="admin-panel relative z-10 w-full max-w-md p-5 shadow-2xl shadow-black/40 sm:p-8"
    >
      <p className="text-xs uppercase tracking-[0.28em] text-admin-accent">Minerva Acme</p>
      <h1 className="display mt-3 text-3xl font-semibold text-chalk">Welcome back</h1>
      <p className="mt-2 text-sm text-admin-muted">Sign in to manage products, people, and site content.</p>

      <div className="mt-8 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs text-admin-muted" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            defaultValue="admin@example.com"
            className="admin-input"
            autoComplete="username"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-admin-muted" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="admin-input"
            autoComplete="current-password"
          />
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

      <button type="submit" className="btn-admin mt-6 w-full" disabled={loading}>
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 20%, #0D948855, transparent 50%), radial-gradient(ellipse at 80% 80%, #14B8A633, transparent 45%)",
        }}
      />
      <Suspense fallback={<div className="text-admin-muted">Loading…</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}

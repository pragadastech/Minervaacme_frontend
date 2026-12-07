"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import { useAuthStore } from "@/store/auth";
import { adminFetch } from "@/lib/api/client";

export default function DashboardPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [products, setProducts] = useState([]);
  const [people, setPeople] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    Promise.all([
      adminFetch("/products", { token }),
      adminFetch("/people", { token }),
    ])
      .then(([p, pe]) => {
        setProducts(p.data || []);
        setPeople(pe.data || []);
      })
      .catch((err) => setError(err.message));
  }, [token]);

  return (
    <>
      <AdminTopbar title="Dashboard" />
      <div className="flex-1 space-y-8 p-6">
        <div>
          <h2 className="display text-2xl font-semibold text-chalk">Minerva Acme content</h2>
          <p className="mt-2 max-w-xl text-sm text-admin-muted">
            Add products and people here. They appear on the public landing page as soon as you save
            them with “Show on landing page” enabled.
          </p>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="admin-panel p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-admin-muted">Products</p>
            <p className="mt-3 display text-3xl font-semibold text-chalk">{products.length}</p>
            <Link href="/admin/products" className="mt-4 inline-block text-sm text-admin-accent">
              Manage products →
            </Link>
          </div>
          <div className="admin-panel p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-admin-muted">People</p>
            <p className="mt-3 display text-3xl font-semibold text-chalk">{people.length}</p>
            <Link href="/admin/people" className="mt-4 inline-block text-sm text-admin-accent">
              Manage people →
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/admin/products" className="btn-admin">
            Add product
          </Link>
          <Link href="/admin/people" className="btn-admin">
            Add person
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-admin-border px-4 py-2 text-sm text-admin-muted hover:text-chalk"
          >
            View landing page
          </Link>
        </div>
      </div>
    </>
  );
}

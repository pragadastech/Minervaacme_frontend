"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/store/auth";

export default function AdminTopbar({ title }) {
  const router = useRouter();
  const { user, clearSession } = useAuthStore();

  function logout() {
    clearSession();
    router.replace("/admin/login");
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-admin-border px-6">
      <h1 className="text-lg font-medium text-chalk">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-sm text-chalk">{user?.full_name || "Admin"}</div>
          <div className="text-xs text-admin-muted">{user?.email}</div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-lg border border-admin-border p-2 text-admin-muted transition hover:text-chalk"
          aria-label="Log out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

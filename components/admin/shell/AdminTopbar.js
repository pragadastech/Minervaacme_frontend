"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Menu } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useAdminShell } from "@/components/admin/shell/AdminShellContext";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import { resetAuthBoot } from "@/lib/api/authSession";

export default function AdminTopbar({ title }) {
  const router = useRouter();
  const { user, clearSession } = useAuthStore();
  const { openSidebar } = useAdminShell();
  const [confirmLogout, setConfirmLogout] = useState(false);

  function logout() {
    setConfirmLogout(false);
    clearSession();
    resetAuthBoot();
    router.replace("/admin/login");
  }

  return (
    <>
      <ConfirmDialog
        open={confirmLogout}
        title="Log out?"
        description="You will need to sign in again to manage site content."
        confirmLabel="Log out"
        cancelLabel="Cancel"
        danger
        onClose={() => setConfirmLogout(false)}
        onConfirm={logout}
      />

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-admin-border bg-admin-bg/95 px-4 backdrop-blur sm:h-16 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={openSidebar}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-admin-border text-admin-muted transition hover:text-chalk lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <h1 className="truncate text-base font-medium text-chalk sm:text-lg">
            {title}
          </h1>
        </div>
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="min-w-0 text-right">
            <div className="max-w-[7rem] truncate text-sm text-chalk sm:max-w-[12rem]">
              {user?.full_name || "Admin"}
            </div>
            <div className="hidden max-w-[12rem] truncate text-xs text-admin-muted sm:block">
              {user?.email}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="rounded-lg border border-admin-border p-2 text-admin-muted transition hover:text-chalk"
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>
    </>
  );
}

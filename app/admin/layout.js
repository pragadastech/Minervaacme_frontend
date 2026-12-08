"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/shell/AdminSidebar";
import { AdminShellContext } from "@/components/admin/shell/AdminShellContext";
import AuthGuard from "@/components/admin/shell/AuthGuard";

function AdminShell({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const closeSidebar = useCallback(() => setOpen(false), []);
  const openSidebar = useCallback(() => setOpen(true), []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const value = useMemo(
    () => ({ openSidebar, closeSidebar }),
    [openSidebar, closeSidebar]
  );

  return (
    <AdminShellContext.Provider value={value}>
      <div className="admin-shell flex min-h-screen">
        <AdminSidebar open={open} onClose={closeSidebar} />
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </AdminShellContext.Provider>
  );
}

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return <div className="admin-shell">{children}</div>;
  }

  return (
    <AuthGuard>
      <AdminShell>{children}</AdminShell>
    </AuthGuard>
  );
}

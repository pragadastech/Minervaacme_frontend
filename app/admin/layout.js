"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/shell/AdminSidebar";
import AuthGuard from "@/components/admin/shell/AuthGuard";

function AdminShell({ children }) {
  return (
    <div className="admin-shell flex min-h-screen">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  // Login route must not share the authenticated shell tree.
  if (isLogin) {
    return <div className="admin-shell">{children}</div>;
  }

  return (
    <AuthGuard>
      <AdminShell>{children}</AdminShell>
    </AuthGuard>
  );
}

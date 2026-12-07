"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Users,
  Image as ImageIcon,
  Settings,
  MessageSquare,
  PanelsTopLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/landing", label: "Landing page", icon: PanelsTopLeft },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/people", label: "People", icon: Users },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/contact", label: "Messages", icon: MessageSquare },
  { href: "/admin/settings", label: "Site settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-admin-border bg-admin-panel">
      <div className="flex h-16 items-center px-5">
        <Link href="/admin/dashboard" className="display text-lg font-semibold tracking-tight">
          Minerva Acme
        </Link>
      </div>
      <p className="px-5 pb-4 text-xs text-admin-muted">Content admin</p>
      <nav className="flex-1 space-y-1 px-3 pb-6" aria-label="Admin">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                active
                  ? "bg-admin-accent/15 text-admin-accent"
                  : "text-admin-muted hover:bg-white/5 hover:text-chalk"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-admin-border p-4">
        <Link href="/" className="text-xs text-admin-muted hover:text-chalk">
          ← View website
        </Link>
      </div>
    </aside>
  );
}

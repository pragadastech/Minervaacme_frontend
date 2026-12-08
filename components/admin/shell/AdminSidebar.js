"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Heart,
  Image as ImageIcon,
  Settings,
  MessageSquare,
  PanelsTopLeft,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/landing", label: "Landing page", icon: PanelsTopLeft },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/people", label: "People", icon: Heart },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/contact", label: "Messages", icon: MessageSquare },
  { href: "/admin/settings", label: "Site settings", icon: Settings },
];

export default function AdminSidebar({ open = false, onClose }) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/55 backdrop-blur-sm transition lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[16.5rem] max-w-[85vw] flex-col border-r border-admin-border bg-admin-panel transition-transform duration-300 lg:static lg:z-auto lg:max-w-none lg:translate-x-0 lg:shrink-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link
            href="/admin/dashboard"
            className="display text-lg font-semibold tracking-tight"
            onClick={onClose}
          >
            Minerva Acme
          </Link>
          <button
            type="button"
            className="rounded-lg border border-admin-border p-2 text-admin-muted lg:hidden"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="px-5 pb-4 text-xs text-admin-muted">Content admin</p>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-6" aria-label="Admin">
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                  active
                    ? "bg-admin-accent/15 text-admin-accent"
                    : "text-admin-muted hover:bg-white/5 hover:text-chalk"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-admin-border p-4">
          <Link
            href="/"
            className="text-xs text-admin-muted hover:text-chalk"
            onClick={onClose}
          >
            ← View website
          </Link>
        </div>
      </aside>
    </>
  );
}

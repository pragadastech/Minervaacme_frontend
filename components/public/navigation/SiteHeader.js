"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

function NavAnchor({ href, className, children, onClick, ...rest }) {
  const isHash = typeof href === "string" && href.includes("#");
  if (isHash) {
    return (
      <a href={href} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href || "/"} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

export default function SiteHeader({ website, navigation }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = website?.header_config || {};
  const items = navigation?.header?.items || [];
  const onHome = pathname === "/";
  const transparentOnHero = header.transparentOnHero !== false && onHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const compact = scrolled || open || !transparentOnHero;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={cn(
          "pointer-events-auto w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          compact
            ? "max-w-3xl rounded-full border border-border/80 bg-background/80 text-foreground shadow-[0_18px_50px_-28px_rgba(11,15,20,0.55)] backdrop-blur-xl"
            : "max-w-content rounded-none border border-transparent bg-transparent text-chalk shadow-none"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-500",
            compact
              ? "h-12 gap-3 px-4 md:h-14 md:px-5"
              : "h-16 px-2 md:h-20 md:px-2"
          )}
        >
          <Link
            href="/"
            className={cn(
              "flex min-w-0 items-center gap-2.5 transition-all duration-500",
              compact && "pl-1"
            )}
          >
            {website?.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={website.logo_url}
                alt={website.site_title || "Logo"}
                className={cn(
                  "w-auto transition-all duration-500",
                  compact ? "h-6" : "h-8"
                )}
              />
            ) : (
              <span
                className={cn(
                  "display truncate font-semibold tracking-tight transition-all duration-500",
                  compact ? "text-base md:text-lg" : "text-xl"
                )}
              >
                {website?.site_title || "Site"}
              </span>
            )}
          </Link>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {items.map((item) => (
              <NavAnchor
                key={item.id}
                href={item.href}
                target={item.open_in_new_tab ? "_blank" : undefined}
                rel={item.open_in_new_tab ? "noreferrer" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition duration-300",
                  compact
                    ? "text-foreground/70 hover:bg-ink/5 hover:text-foreground"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {item.label}
              </NavAnchor>
            ))}
            {header.showCta && header.ctaLabel && (
              <NavAnchor
                href={header.ctaHref || "/#products"}
                className={cn(
                  "ml-1 inline-flex items-center justify-center rounded-full px-4 py-1.5 text-sm font-medium transition duration-300",
                  compact
                    ? "bg-accent text-accent-foreground hover:brightness-110"
                    : "bg-chalk text-ink hover:brightness-95"
                )}
              >
                {header.ctaLabel}
              </NavAnchor>
            )}
          </nav>

          <button
            type="button"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full transition md:hidden",
              compact
                ? "bg-ink/5 text-foreground"
                : "bg-white/10 text-chalk"
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {open && (
          <div
            className={cn(
              "border-t px-4 pb-4 pt-2 md:hidden",
              compact
                ? "rounded-b-[1.75rem] border-border/70 text-foreground"
                : "border-white/15 text-chalk"
            )}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {items.map((item) => (
                <NavAnchor
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3 py-2.5 text-sm transition",
                    compact
                      ? "text-foreground/80 hover:bg-ink/5"
                      : "text-white/85 hover:bg-white/10"
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavAnchor>
              ))}
              {header.showCta && header.ctaLabel && (
                <NavAnchor
                  href={header.ctaHref || "/#products"}
                  className="mt-1 inline-flex w-fit items-center justify-center rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground"
                  onClick={() => setOpen(false)}
                >
                  {header.ctaLabel}
                </NavAnchor>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

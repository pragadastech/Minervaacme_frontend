"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { scrollToSection } from "@/lib/scroll";

/** Handles landing on /#section only. Clicks are owned by ScrollLink. */
export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) return undefined;

    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      scrollToSection(window.location.hash, { behavior: "auto" });
    };

    // Single deferred jump after first paint (no retry spam)
    const t = window.setTimeout(run, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}

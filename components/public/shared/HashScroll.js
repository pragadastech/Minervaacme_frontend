"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function scrollToHash(hash, { retries = 12 } = {}) {
  if (!hash || hash === "#") return;

  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return;

  const run = (attempt) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: attempt === 0 ? "auto" : "smooth", block: "start" });
      return;
    }
    if (attempt < retries) {
      window.setTimeout(() => run(attempt + 1), 50 + attempt * 25);
    }
  };

  run(0);
}

export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const handle = () => scrollToHash(window.location.hash);
    // Wait a tick so layout/images don't yank scroll back to the hero
    const t0 = window.setTimeout(handle, 0);
    const t1 = window.setTimeout(handle, 120);
    const t2 = window.setTimeout(handle, 400);

    window.addEventListener("hashchange", handle);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("hashchange", handle);
    };
  }, [pathname]);

  return null;
}

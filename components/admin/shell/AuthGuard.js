"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthHydrated } from "@/hooks/useAuthHydrated";
import {
  bootAuthenticatedSession,
  resetAuthBoot,
} from "@/lib/api/authSession";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const hydrated = useAuthHydrated();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hydrated) return undefined;

    let cancelled = false;

    bootAuthenticatedSession()
      .then((result) => {
        if (cancelled) return;
        if (result.ok) {
          setReady(true);
          return;
        }
        resetAuthBoot();
        router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      })
      .catch(() => {
        if (cancelled) return;
        resetAuthBoot();
        router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      });

    return () => {
      cancelled = true;
    };
    // Intentionally only re-run when storage hydration completes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated || !ready) {
    return (
      <div className="admin-shell flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full border-2 border-admin-accent border-t-transparent" />
      </div>
    );
  }

  return children;
}

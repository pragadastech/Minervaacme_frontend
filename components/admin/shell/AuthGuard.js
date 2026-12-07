"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import { getMe } from "@/lib/api/admin";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const accessToken = useAuthStore((s) => s.accessToken);
  const setUser = useAuthStore((s) => s.setUser);
  const clearSession = useAuthStore((s) => s.clearSession);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function verify() {
      if (!accessToken) {
        router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
        return;
      }

      try {
        const res = await getMe(accessToken);
        if (!cancelled) {
          setUser(res.data);
          setReady(true);
        }
      } catch {
        clearSession();
        router.replace("/admin/login");
      }
    }

    verify();
    return () => {
      cancelled = true;
    };
  }, [accessToken, pathname, router, setUser, clearSession]);

  if (!ready) {
    return (
      <div className="admin-shell flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full border-2 border-admin-accent border-t-transparent" />
      </div>
    );
  }

  return children;
}

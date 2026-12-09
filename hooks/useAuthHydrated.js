"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth";

/** True once Zustand has finished loading auth from localStorage. */
export function useAuthHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const finish = () => setHydrated(true);

    // Already done (common on fast reloads)
    if (useAuthStore.persist.hasHydrated()) {
      finish();
      return undefined;
    }

    const unsub = useAuthStore.persist.onFinishHydration(finish);

    // Safety: force rehydrate if it never started
    useAuthStore.persist.rehydrate().then(finish).catch(finish);

    return unsub;
  }, []);

  return hydrated;
}

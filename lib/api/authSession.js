import { ApiError } from "@/lib/api/client";
import { getMe, refreshToken as refreshTokenRequest } from "@/lib/api/admin";
import { useAuthStore } from "@/store/auth";

let refreshInFlight = null;
let sessionBootPromise = null;

export function resetAuthBoot() {
  sessionBootPromise = null;
  refreshInFlight = null;
}

export function bootAuthenticatedSession() {
  if (!sessionBootPromise) {
    sessionBootPromise = ensureAuthenticatedSession().finally(() => {
      // Keep resolved promise cached for this page lifetime
    });
  }
  return sessionBootPromise;
}

function readPersistedAuth() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("nexus-auth");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state || null;
  } catch {
    return null;
  }
}

/** Ensure store has tokens after hydration / direct localStorage fallback. */
export function syncAuthFromStorage() {
  const current = useAuthStore.getState();
  if (current.accessToken || current.refreshToken) return current;

  const saved = readPersistedAuth();
  if (!saved) return current;

  useAuthStore.setState({
    accessToken: saved.accessToken || null,
    refreshToken: saved.refreshToken || null,
    user: saved.user || null,
  });
  return useAuthStore.getState();
}

async function rotateRefresh(refreshToken) {
  if (!refreshToken) throw new Error("Missing refresh token");

  if (!refreshInFlight) {
    refreshInFlight = refreshTokenRequest(refreshToken)
      .then((res) => {
        const tokens = res.data || {};
        if (!tokens.access_token) throw new Error("No access token from refresh");
        useAuthStore.getState().setSession({
          accessToken: tokens.access_token,
          refreshToken: tokens.refresh_token || refreshToken,
        });
        return tokens.access_token;
      })
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
}

/**
 * Validate session. Only clears auth on definitive auth failure (401/403).
 * Network / server errors keep the stored session.
 */
export async function ensureAuthenticatedSession() {
  syncAuthFromStorage();
  let { accessToken, refreshToken, user, setUser, clearSession } =
    useAuthStore.getState();

  if (!accessToken && refreshToken) {
    try {
      accessToken = await rotateRefresh(refreshToken);
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        clearSession();
        resetAuthBoot();
        return { ok: false, reason: "unauthorized" };
      }
      // Keep session on transient refresh failures
      if (user && refreshToken) {
        return { ok: true, soft: true, user };
      }
      return { ok: false, reason: "refresh_failed" };
    }
  }

  if (!accessToken) {
    return { ok: false, reason: "missing_token" };
  }

  try {
    const me = await getMe(accessToken);
    setUser(me.data);
    return { ok: true, user: me.data };
  } catch (err) {
    const unauthorized =
      err instanceof ApiError && (err.status === 401 || err.status === 403);

    if (unauthorized && refreshToken) {
      try {
        const nextAccess = await rotateRefresh(refreshToken);
        const me = await getMe(nextAccess);
        setUser(me.data);
        return { ok: true, user: me.data };
      } catch (refreshErr) {
        if (
          refreshErr instanceof ApiError &&
          (refreshErr.status === 401 || refreshErr.status === 403)
        ) {
          clearSession();
          resetAuthBoot();
          return { ok: false, reason: "unauthorized" };
        }
        if (user) return { ok: true, soft: true, user };
        return { ok: false, reason: "refresh_failed" };
      }
    }

    if (unauthorized) {
      clearSession();
      resetAuthBoot();
      return { ok: false, reason: "unauthorized" };
    }

    // Network / 5xx — keep the stored session rather than forcing logout
    return { ok: true, soft: true, user: user || null };
  }
}

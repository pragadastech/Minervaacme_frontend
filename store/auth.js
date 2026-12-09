"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setSession: ({ accessToken, refreshToken, user } = {}) =>
        set({
          accessToken:
            accessToken !== undefined ? accessToken : get().accessToken,
          refreshToken:
            refreshToken !== undefined ? refreshToken : get().refreshToken,
          user: user !== undefined ? user : get().user,
        }),
      setUser: (user) => set({ user }),
      clearSession: () =>
        set({ accessToken: null, refreshToken: null, user: null }),
      isAuthenticated: () => Boolean(get().accessToken || get().refreshToken),
    }),
    {
      name: "nexus-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);

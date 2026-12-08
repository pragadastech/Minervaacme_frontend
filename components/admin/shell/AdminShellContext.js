"use client";

import { createContext, useContext } from "react";

export const AdminShellContext = createContext({
  openSidebar: () => {},
  closeSidebar: () => {},
});

export function useAdminShell() {
  return useContext(AdminShellContext);
}

"use client";

import { useEffect } from "react";
import { applyTheme } from "@/lib/utils";

export default function ThemeApplicator({ theme }) {
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
  return null;
}

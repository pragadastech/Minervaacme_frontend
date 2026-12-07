import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function applyTheme(theme = {}) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const colors = theme.colors || {};
  const typography = theme.typography || {};
  const spacing = theme.spacing || {};

  if (colors.background) root.style.setProperty("--color-background", colors.background);
  if (colors.foreground) root.style.setProperty("--color-foreground", colors.foreground);
  if (colors.muted) root.style.setProperty("--color-muted", colors.muted);
  if (colors.accent) root.style.setProperty("--color-accent", colors.accent);
  if (colors.accentForeground) {
    root.style.setProperty("--color-accent-foreground", colors.accentForeground);
  }
  if (colors.surface) root.style.setProperty("--color-surface", colors.surface);
  if (colors.border) root.style.setProperty("--color-border", colors.border);
  if (typography.displayFont) root.style.setProperty("--font-display", typography.displayFont);
  if (typography.bodyFont) root.style.setProperty("--font-body", typography.bodyFont);
  if (spacing.sectionY) root.style.setProperty("--section-y", spacing.sectionY);
  if (spacing.containerMax) root.style.setProperty("--container-max", spacing.containerMax);
  if (theme.radius) root.style.setProperty("--radius", theme.radius);
}

export function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

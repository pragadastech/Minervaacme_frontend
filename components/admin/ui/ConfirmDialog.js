"use client";

import { X } from "lucide-react";

/**
 * Modal that only closes via the close icon, Cancel, or Confirm —
 * never by clicking the backdrop.
 */
export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  description = "",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
  onConfirm,
  onClose,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" aria-hidden />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-admin-border bg-admin-panel p-5 shadow-2xl shadow-black/40">
        <div className="flex items-start justify-between gap-3">
          <h2 id="confirm-dialog-title" className="text-lg font-medium text-chalk">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-admin-border p-1.5 text-admin-muted transition hover:text-chalk"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {description ? (
          <p className="mt-3 text-sm leading-6 text-admin-muted">{description}</p>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-admin-border px-4 py-2 text-sm text-admin-muted transition hover:text-chalk"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={
              danger
                ? "rounded-lg bg-red-500/90 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500"
                : "btn-admin"
            }
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

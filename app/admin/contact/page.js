"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import { useAuthStore } from "@/store/auth";
import { adminFetch } from "@/lib/api/client";

function formatDate(value) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return value;
  }
}

export default function ContactAdminPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [rows, setRows] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    const res = await adminFetch("/contacts", { token });
    setRows(res.data || []);
  }

  useEffect(() => {
    if (!token) return;
    load().catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function setStatus(id, status) {
    setError("");
    try {
      await adminFetch(`/contacts/${id}`, {
        method: "PATCH",
        token,
        body: { status },
      });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <AdminTopbar title="Messages" />
      <div className="flex-1 space-y-4 p-6">
        <p className="text-sm text-admin-muted">
          Contact form submissions from the website.
        </p>
        {error && <p className="text-sm text-red-400">{error}</p>}

        <div className="space-y-3">
          {rows.map((row) => {
            const open = expandedId === row.id;
            return (
              <article key={row.id} className="admin-panel overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left"
                  onClick={() => setExpandedId(open ? null : row.id)}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-medium text-chalk">{row.name}</span>
                      <span className="text-sm text-admin-muted">{row.email}</span>
                      {row.phone && (
                        <span className="text-sm text-admin-muted">{row.phone}</span>
                      )}
                    </div>
                    <p className="truncate text-sm text-chalk/90">
                      {row.subject || "No subject"}
                    </p>
                    {!open && row.message && (
                      <p className="line-clamp-2 text-sm text-admin-muted">
                        {row.message}
                      </p>
                    )}
                    <p className="text-xs text-admin-muted">{formatDate(row.created_at)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="rounded-md border border-admin-border px-2 py-0.5 text-xs capitalize text-admin-muted">
                      {row.status}
                    </span>
                    <span className="text-xs text-admin-accent">
                      {open ? "Hide" : "View"}
                    </span>
                  </div>
                </button>

                {open && (
                  <div className="space-y-4 border-t border-admin-border px-4 py-4">
                    <div className="grid gap-3 text-sm md:grid-cols-2">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-admin-muted">Name</p>
                        <p className="mt-1 text-chalk">{row.name}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-admin-muted">Email</p>
                        <a
                          href={`mailto:${row.email}`}
                          className="mt-1 block text-admin-accent"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {row.email}
                        </a>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-admin-muted">Phone</p>
                        <p className="mt-1 text-chalk">{row.phone || "—"}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-admin-muted">Received</p>
                        <p className="mt-1 text-chalk">{formatDate(row.created_at)}</p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="text-xs uppercase tracking-wide text-admin-muted">Subject</p>
                        <p className="mt-1 text-chalk">{row.subject || "—"}</p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="text-xs uppercase tracking-wide text-admin-muted">Message</p>
                        <p className="mt-1 whitespace-pre-wrap text-chalk leading-6">
                          {row.message || "—"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-admin-border pt-4">
                      <label className="text-xs text-admin-muted">Status</label>
                      <select
                        className="admin-input w-auto"
                        value={row.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setStatus(row.id, e.target.value)}
                      >
                        <option value="new">new</option>
                        <option value="in_progress">in_progress</option>
                        <option value="closed">closed</option>
                        <option value="spam">spam</option>
                      </select>
                    </div>
                  </div>
                )}
              </article>
            );
          })}

          {!rows.length && (
            <div className="admin-panel px-4 py-10 text-center text-sm text-admin-muted">
              No submissions yet.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

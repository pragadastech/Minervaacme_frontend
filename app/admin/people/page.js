"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import { useAuthStore } from "@/store/auth";
import { adminFetch } from "@/lib/api/client";
import { uploadMedia } from "@/lib/api/admin";

const emptyForm = {
  full_name: "",
  relationship: "",
  bio: "",
  photo_url: "",
  is_published: true,
};

export default function PeopleAdminPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  async function load() {
    const res = await adminFetch("/people", { token });
    setRows(res.data || []);
  }

  useEffect(() => {
    if (token) load().catch((err) => setMessage(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  function startEdit(row) {
    setEditingId(row.id);
    setForm({
      full_name: row.full_name || "",
      relationship: row.relationship || "",
      bio: row.bio || "",
      photo_url: row.photo_url || "",
      is_published: row.is_published !== false,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function onUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadMedia(token, file, { alt_text: form.full_name || file.name });
      setForm((f) => ({ ...f, photo_url: res.data.url }));
      setMessage("Photo uploaded");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      if (editingId) {
        await adminFetch(`/people/${editingId}`, { method: "PATCH", token, body: form });
        setMessage("Person updated");
      } else {
        await adminFetch("/people", { method: "POST", token, body: form });
        setMessage("Person added — visible on the landing page");
      }
      resetForm();
      await load();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    const id = deleteId;
    setDeleteId(null);
    await adminFetch(`/people/${id}`, { method: "DELETE", token });
    if (editingId === id) resetForm();
    await load();
  }

  return (
    <>
      <AdminTopbar title="People" />
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Remove this person?"
        description="This cannot be undone. They will no longer appear on the landing page."
        confirmLabel="Remove"
        cancelLabel="Cancel"
        danger
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
      <div className="admin-page">
        <p className="max-w-2xl text-sm text-admin-muted">
          Add people dedicated to Minerva Acme — photo, name, relationship, and a short description.
        </p>
        {message && <p className="text-sm text-admin-accent">{message}</p>}

        <form onSubmit={onSubmit} className="admin-panel grid max-w-3xl gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">
            {editingId ? "Edit person" : "Add person"}
          </h2>
          <div>
            <label className="mb-1.5 block text-xs text-admin-muted">Name</label>
            <input
              required
              className="admin-input"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-admin-muted">Relationship</label>
            <input
              required
              className="admin-input"
              value={form.relationship}
              onChange={(e) => setForm({ ...form, relationship: e.target.value })}
              placeholder="e.g. Founder, Partner, Advisor"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-admin-muted">Description</label>
            <textarea
              className="admin-input"
              rows={4}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Short bio or dedication note"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-admin-muted">Photo</label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="btn-admin cursor-pointer">
                {uploading ? "Uploading…" : "Upload photo"}
                <input type="file" accept="image/*" className="hidden" onChange={onUpload} disabled={uploading} />
              </label>
              <input
                className="admin-input flex-1"
                value={form.photo_url}
                onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
                placeholder="Or paste photo URL"
              />
            </div>
            {form.photo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.photo_url} alt="" className="mt-3 h-28 w-28 rounded-full object-cover" />
            )}
          </div>
          <label className="flex items-center gap-2 text-sm text-admin-muted md:col-span-2">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            />
            Show on landing page
          </label>
          <div className="flex gap-3 md:col-span-2">
            <button type="submit" className="btn-admin" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Save changes" : "Add person"}
            </button>
            {editingId && (
              <button type="button" className="rounded-lg border border-admin-border px-4 py-2 text-sm text-admin-muted" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="admin-panel divide-y divide-admin-border overflow-hidden">
          {rows.map((row) => (
            <div key={row.id} className="flex flex-wrap items-center gap-4 px-4 py-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-ink/50">
                {row.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.photo_url} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-chalk">{row.full_name}</p>
                <p className="text-sm text-admin-accent">{row.relationship}</p>
                <p className="truncate text-sm text-admin-muted">{row.bio || "No description"}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="text-sm text-admin-accent" onClick={() => startEdit(row)}>
                  Edit
                </button>
                <button type="button" className="text-sm text-red-400" onClick={() => setDeleteId(row.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!rows.length && (
            <p className="p-6 text-sm text-admin-muted">No people yet. Add someone above.</p>
          )}
        </div>
      </div>
    </>
  );
}

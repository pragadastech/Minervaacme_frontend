"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import { useAuthStore } from "@/store/auth";
import { adminFetch } from "@/lib/api/client";
import { uploadMedia } from "@/lib/api/admin";

const emptyForm = {
  title: "",
  description: "",
  image_url: "",
  product_url: "",
  is_published: true,
};

export default function ProductsAdminPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  async function load() {
    const res = await adminFetch("/products", { token });
    setRows(res.data || []);
  }

  useEffect(() => {
    if (token) load().catch((err) => setMessage(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  function startEdit(row) {
    setEditingId(row.id);
    setForm({
      title: row.title || "",
      description: row.description || "",
      image_url: row.image_url || "",
      product_url: row.product_url || "",
      is_published: row.is_published !== false,
    });
    setMessage("");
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
      const res = await uploadMedia(token, file, { alt_text: form.title || file.name });
      setForm((f) => ({ ...f, image_url: res.data.url }));
      setMessage("Image uploaded");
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
        await adminFetch(`/products/${editingId}`, {
          method: "PATCH",
          token,
          body: form,
        });
        setMessage("Product updated");
      } else {
        await adminFetch("/products", { method: "POST", token, body: form });
        setMessage("Product added — it will show on the landing page");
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
    await adminFetch(`/products/${id}`, { method: "DELETE", token });
    if (editingId === id) resetForm();
    await load();
  }

  return (
    <>
      <AdminTopbar title="Products" />
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete this product?"
        description="This cannot be undone. The product will be removed from the landing page."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
      <div className="admin-page">
        <p className="max-w-2xl text-sm text-admin-muted">
          Add a product with a name, image, description, and application link. Published products
          appear on the Minerva Acme landing page.
        </p>

        {message && <p className="text-sm text-admin-accent">{message}</p>}

        <form onSubmit={onSubmit} className="admin-panel grid max-w-3xl gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">
            {editingId ? "Edit product" : "Add product"}
          </h2>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-admin-muted">Product name</label>
            <input
              required
              className="admin-input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Minerva Analytics"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-admin-muted">Description</label>
            <textarea
              className="admin-input"
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="What this product does"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-admin-muted">Application URL</label>
            <input
              className="admin-input"
              type="url"
              value={form.product_url}
              onChange={(e) => setForm({ ...form, product_url: e.target.value })}
              placeholder="https://app.example.com"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs text-admin-muted">Image</label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="btn-admin cursor-pointer">
                {uploading ? "Uploading…" : "Upload image"}
                <input type="file" accept="image/*" className="hidden" onChange={onUpload} disabled={uploading} />
              </label>
              <input
                className="admin-input flex-1"
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                placeholder="Or paste image URL"
              />
            </div>
            {form.image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.image_url} alt="" className="mt-3 h-28 w-auto rounded object-cover" />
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
              {saving ? "Saving…" : editingId ? "Save changes" : "Add product"}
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
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded bg-ink/50">
                {row.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.image_url} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-chalk">{row.title}</p>
                <p className="truncate text-sm text-admin-muted">{row.description || "No description"}</p>
                {row.product_url && (
                  <a href={row.product_url} target="_blank" rel="noreferrer" className="text-xs text-admin-accent">
                    {row.product_url}
                  </a>
                )}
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
            <p className="p-6 text-sm text-admin-muted">No products yet. Add your first product above.</p>
          )}
        </div>
      </div>
    </>
  );
}

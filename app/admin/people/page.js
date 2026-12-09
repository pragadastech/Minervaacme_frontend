"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import { useAuthStore } from "@/store/auth";
import { adminFetch } from "@/lib/api/client";
import { reorderPeople, uploadMedia } from "@/lib/api/admin";

const emptyForm = {
  full_name: "",
  relationship: "",
  bio: "",
  photo_url: "",
  is_published: true,
};

function SortablePersonRow({
  row,
  index,
  total,
  reordering,
  onMove,
  onEdit,
  onDelete,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: row.id, disabled: reordering });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex flex-wrap items-center gap-3 px-4 py-4 sm:gap-4 ${
        isDragging ? "relative z-10 bg-admin-panel/95 shadow-lg ring-1 ring-admin-accent/40" : ""
      }`}
    >
      <button
        type="button"
        className="cursor-grab touch-none rounded p-1 text-admin-muted transition hover:bg-ink/40 hover:text-chalk active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={`Drag to reorder ${row.full_name}`}
        disabled={reordering || total < 2}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <span className="w-6 shrink-0 text-center text-xs font-medium text-admin-muted">
        #{index + 1}
      </span>

      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-ink/50">
        {row.photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={row.photo_url} alt="" className="h-full w-full object-cover" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-medium text-chalk">{row.full_name}</p>
          {row.is_published === false ? (
            <span className="rounded bg-ink/60 px-2 py-0.5 text-[11px] text-admin-muted">
              Hidden
            </span>
          ) : null}
        </div>
        <p className="text-sm text-admin-accent">{row.relationship}</p>
        <p className="truncate text-sm text-admin-muted">{row.bio || "No description"}</p>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="rounded border border-admin-border p-1.5 text-admin-muted transition hover:border-admin-accent/60 hover:text-chalk disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={`Move ${row.full_name} up`}
          title="Move up"
          disabled={reordering || index === 0}
          onClick={() => onMove(index, index - 1)}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="rounded border border-admin-border p-1.5 text-admin-muted transition hover:border-admin-accent/60 hover:text-chalk disabled:cursor-not-allowed disabled:opacity-35"
          aria-label={`Move ${row.full_name} down`}
          title="Move down"
          disabled={reordering || index === total - 1}
          onClick={() => onMove(index, index + 1)}
        >
          <ArrowDown className="h-4 w-4" />
        </button>
      </div>

      <div className="flex gap-3 pl-1">
        <button type="button" className="text-sm text-admin-accent" onClick={() => onEdit(row)}>
          Edit
        </button>
        <button type="button" className="text-sm text-red-400" onClick={() => onDelete(row.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default function PeopleAdminPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  async function load() {
    const res = await adminFetch("/people?page_size=100", { token });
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

  async function applyReorder(fromIndex, toIndex) {
    if (
      reordering ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= rows.length ||
      toIndex >= rows.length
    ) {
      return;
    }

    const previousRows = rows;
    const nextRows = arrayMove(rows, fromIndex, toIndex);
    setRows(nextRows);
    setReordering(true);
    setMessage("");

    try {
      const res = await reorderPeople(
        token,
        nextRows.map((item) => item.id)
      );
      setRows(res.data || nextRows);
      setMessage("Order updated — landing page will display this order");
    } catch (err) {
      setRows(previousRows);
      setMessage(err.message);
    } finally {
      setReordering(false);
    }
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = rows.findIndex((item) => item.id === active.id);
    const newIndex = rows.findIndex((item) => item.id === over.id);
    applyReorder(oldIndex, newIndex);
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

        <div className="admin-panel overflow-hidden">
          {rows.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-admin-border px-4 py-3 text-xs text-admin-muted">
              <span>
                {rows.length > 1
                  ? "Drag rows or use the arrows to set the order shown on the landing page."
                  : "Landing page display order"}
              </span>
              {reordering ? <span className="text-admin-accent">Saving order…</span> : null}
            </div>
          )}
          <DndContext
            id="people-sortable"
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={rows.map((r) => r.id)} strategy={verticalListSortingStrategy}>
              <div className="divide-y divide-admin-border">
                {rows.map((row, index) => (
                  <SortablePersonRow
                    key={row.id}
                    row={row}
                    index={index}
                    total={rows.length}
                    reordering={reordering}
                    onMove={applyReorder}
                    onEdit={startEdit}
                    onDelete={setDeleteId}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
          {!rows.length && (
            <p className="p-6 text-sm text-admin-muted">No people yet. Add someone above.</p>
          )}
        </div>
      </div>
    </>
  );
}

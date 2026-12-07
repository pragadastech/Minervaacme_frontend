"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import { listMedia, uploadMedia } from "@/lib/api/admin";
import { useAuthStore } from "@/store/auth";
import { formatBytes } from "@/lib/utils";

export default function MediaPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [items, setItems] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const res = await listMedia(token);
    setItems(res.data || []);
  }

  useEffect(() => {
    if (token) load().catch((err) => setMessage(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function onUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadMedia(token, file);
      await load();
      setMessage("Uploaded");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <>
      <AdminTopbar title="Media library" />
      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-admin-muted">{items.length} assets</p>
          <label className="btn-admin cursor-pointer">
            {uploading ? "Uploading…" : "Upload"}
            <input type="file" className="hidden" onChange={onUpload} disabled={uploading} />
          </label>
        </div>
        {message && <p className="text-sm text-admin-accent">{message}</p>}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => (
            <div key={item.id} className="admin-panel overflow-hidden">
              <div className="aspect-square bg-ink/50">
                {item.media_type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.url} alt={item.alt_text || item.original_filename} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-admin-muted">
                    {item.media_type}
                  </div>
                )}
              </div>
              <div className="space-y-1 p-3">
                <p className="truncate text-sm text-chalk">{item.original_filename}</p>
                <p className="text-xs text-admin-muted">{formatBytes(item.file_size)}</p>
              </div>
            </div>
          ))}
        </div>
        {!items.length && <p className="text-sm text-admin-muted">No media yet. Upload your first asset.</p>}
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import { getSettings, updateSettings, uploadMedia } from "@/lib/api/admin";
import { useAuthStore } from "@/store/auth";

export default function SettingsPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [settings, setSettings] = useState(null);
  const [logoUrl, setLogoUrl] = useState("");
  const [faviconUrl, setFaviconUrl] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState("");

  useEffect(() => {
    if (!token) return;
    getSettings(token)
      .then((res) => {
        setSettings(res.data);
        setLogoUrl(res.data?.logo_url || "");
        setFaviconUrl(res.data?.favicon_url || "");
      })
      .catch((err) => setMessage(err.message));
  }, [token]);

  async function onUpload(e, kind) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(kind);
    setMessage("");
    try {
      const res = await uploadMedia(token, file, {
        alt_text: kind === "logo" ? "Site logo" : "Favicon",
        category: "brand",
      });
      const url = res.data?.url || "";
      if (kind === "logo") setLogoUrl(url);
      else setFaviconUrl(url);
      setMessage(kind === "logo" ? "Logo uploaded — save settings to apply" : "Favicon uploaded — save settings to apply");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setUploading("");
      e.target.value = "";
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const form = new FormData(e.currentTarget);
      const theme = settings.theme || {};
      theme.colors = {
        ...(theme.colors || {}),
        accent: form.get("accent"),
        background: form.get("background"),
        foreground: form.get("foreground"),
      };
      const res = await updateSettings(token, {
        site_title: form.get("site_title"),
        tagline: form.get("tagline"),
        logo_url: logoUrl || null,
        favicon_url: faviconUrl || null,
        theme,
        contact_info: {
          email: form.get("email") || "",
          phone: form.get("phone") || "",
          address: form.get("address") || "",
        },
        social_links: {
          twitter: form.get("twitter") || "",
          linkedin: form.get("linkedin") || "",
          github: form.get("github") || "",
        },
        header_config: {
          ...(settings.header_config || {}),
          ctaLabel: form.get("cta_label") || "",
          ctaHref: form.get("cta_href") || "",
          showCta: true,
        },
        footer_config: {
          ...(settings.footer_config || {}),
          copyright: form.get("copyright") || "",
        },
      });
      setSettings(res.data);
      setLogoUrl(res.data?.logo_url || "");
      setFaviconUrl(res.data?.favicon_url || "");
      setMessage("Settings saved");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!settings) {
    return (
      <>
        <AdminTopbar title="Website settings" />
        <div className="p-6 text-admin-muted">Loading…</div>
      </>
    );
  }

  const colors = settings.theme?.colors || {};
  const contact = settings.contact_info || {};
  const social = settings.social_links || {};
  const header = settings.header_config || {};
  const footer = settings.footer_config || {};

  return (
    <>
      <AdminTopbar title="Website settings" />
      <form onSubmit={onSubmit} className="admin-page">
        {message && <p className="text-sm text-admin-accent">{message}</p>}

        <div className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Brand</h2>
          <input
            name="site_title"
            defaultValue={settings.site_title}
            className="admin-input"
            placeholder="Site title"
          />
          <input
            name="tagline"
            defaultValue={settings.tagline || ""}
            className="admin-input"
            placeholder="Tagline"
          />

          <div className="md:col-span-2 space-y-3 rounded-lg border border-admin-border p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-chalk">Logo</p>
                <p className="mt-1 text-xs text-admin-muted">
                  Shown in the public site header. PNG or SVG works best.
                </p>
              </div>
              <label className="btn-admin cursor-pointer">
                {uploading === "logo" ? "Uploading…" : "Upload logo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onUpload(e, "logo")}
                  disabled={!!uploading}
                />
              </label>
            </div>

            {logoUrl ? (
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-16 items-center rounded-lg border border-admin-border bg-chalk px-4 py-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoUrl}
                    alt="Logo preview"
                    className="max-h-12 w-auto max-w-[220px] object-contain"
                  />
                </div>
                <button
                  type="button"
                  className="text-sm text-red-400 hover:text-red-300"
                  onClick={() => setLogoUrl("")}
                >
                  Remove logo
                </button>
              </div>
            ) : (
              <p className="text-sm text-admin-muted">No logo uploaded yet.</p>
            )}

            <div>
              <label className="mb-1.5 block text-xs text-admin-muted">
                Or paste logo URL
              </label>
              <input
                className="admin-input"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                placeholder="https://…"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-3 rounded-lg border border-admin-border p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-chalk">Favicon</p>
                <p className="mt-1 text-xs text-admin-muted">
                  Small icon in the browser tab.
                </p>
              </div>
              <label className="btn-admin cursor-pointer">
                {uploading === "favicon" ? "Uploading…" : "Upload favicon"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onUpload(e, "favicon")}
                  disabled={!!uploading}
                />
              </label>
            </div>

            {faviconUrl ? (
              <div className="flex flex-wrap items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={faviconUrl}
                  alt="Favicon preview"
                  className="h-10 w-10 rounded object-contain"
                />
                <button
                  type="button"
                  className="text-sm text-red-400 hover:text-red-300"
                  onClick={() => setFaviconUrl("")}
                >
                  Remove favicon
                </button>
              </div>
            ) : null}

            <div>
              <label className="mb-1.5 block text-xs text-admin-muted">
                Or paste favicon URL
              </label>
              <input
                className="admin-input"
                value={faviconUrl}
                onChange={(e) => setFaviconUrl(e.target.value)}
                placeholder="https://…"
              />
            </div>
          </div>
        </div>

        <div className="admin-panel grid gap-4 p-5 md:grid-cols-3">
          <h2 className="md:col-span-3 font-medium text-chalk">Colors</h2>
          <label className="text-xs text-admin-muted">
            Accent
            <input
              name="accent"
              type="color"
              defaultValue={colors.accent || "#0D9488"}
              className="mt-2 h-10 w-full"
            />
          </label>
          <label className="text-xs text-admin-muted">
            Background
            <input
              name="background"
              type="color"
              defaultValue={colors.background || "#F7F5F2"}
              className="mt-2 h-10 w-full"
            />
          </label>
          <label className="text-xs text-admin-muted">
            Foreground
            <input
              name="foreground"
              type="color"
              defaultValue={colors.foreground || "#0B0F14"}
              className="mt-2 h-10 w-full"
            />
          </label>
        </div>

        <div className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Contact & social</h2>
          <input name="email" defaultValue={contact.email || ""} className="admin-input" placeholder="Email" />
          <input name="phone" defaultValue={contact.phone || ""} className="admin-input" placeholder="Phone" />
          <input
            name="address"
            defaultValue={contact.address || ""}
            className="admin-input md:col-span-2"
            placeholder="Address"
          />
          <input name="twitter" defaultValue={social.twitter || ""} className="admin-input" placeholder="Twitter URL" />
          <input name="linkedin" defaultValue={social.linkedin || ""} className="admin-input" placeholder="LinkedIn URL" />
          <input name="github" defaultValue={social.github || ""} className="admin-input" placeholder="GitHub URL" />
        </div>

        <div className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Header / footer</h2>
          <input
            name="cta_label"
            defaultValue={header.ctaLabel || ""}
            className="admin-input"
            placeholder="Header CTA label"
          />
          <input
            name="cta_href"
            defaultValue={header.ctaHref || ""}
            className="admin-input"
            placeholder="Header CTA href"
          />
          <input
            name="copyright"
            defaultValue={footer.copyright || ""}
            className="admin-input md:col-span-2"
            placeholder="Copyright"
          />
        </div>

        <button type="submit" className="btn-admin" disabled={saving}>
          {saving ? "Saving…" : "Save settings"}
        </button>
      </form>
    </>
  );
}

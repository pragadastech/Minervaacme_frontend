"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import { getSettings, updateSettings } from "@/lib/api/admin";
import { useAuthStore } from "@/store/auth";

export default function SettingsPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [settings, setSettings] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!token) return;
    getSettings(token)
      .then((res) => setSettings(res.data))
      .catch((err) => setMessage(err.message));
  }, [token]);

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
        logo_url: form.get("logo_url") || null,
        favicon_url: form.get("favicon_url") || null,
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
      <form onSubmit={onSubmit} className="flex-1 space-y-6 p-6">
        {message && <p className="text-sm text-admin-accent">{message}</p>}
        <div className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Brand</h2>
          <input name="site_title" defaultValue={settings.site_title} className="admin-input" placeholder="Site title" />
          <input name="tagline" defaultValue={settings.tagline || ""} className="admin-input" placeholder="Tagline" />
          <input name="logo_url" defaultValue={settings.logo_url || ""} className="admin-input" placeholder="Logo URL" />
          <input name="favicon_url" defaultValue={settings.favicon_url || ""} className="admin-input" placeholder="Favicon URL" />
        </div>
        <div className="admin-panel grid gap-4 p-5 md:grid-cols-3">
          <h2 className="md:col-span-3 font-medium text-chalk">Colors</h2>
          <label className="text-xs text-admin-muted">
            Accent
            <input name="accent" type="color" defaultValue={colors.accent || "#0D9488"} className="mt-2 h-10 w-full" />
          </label>
          <label className="text-xs text-admin-muted">
            Background
            <input name="background" type="color" defaultValue={colors.background || "#F7F5F2"} className="mt-2 h-10 w-full" />
          </label>
          <label className="text-xs text-admin-muted">
            Foreground
            <input name="foreground" type="color" defaultValue={colors.foreground || "#0B0F14"} className="mt-2 h-10 w-full" />
          </label>
        </div>
        <div className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Contact & social</h2>
          <input name="email" defaultValue={contact.email || ""} className="admin-input" placeholder="Email" />
          <input name="phone" defaultValue={contact.phone || ""} className="admin-input" placeholder="Phone" />
          <input name="address" defaultValue={contact.address || ""} className="admin-input md:col-span-2" placeholder="Address" />
          <input name="twitter" defaultValue={social.twitter || ""} className="admin-input" placeholder="Twitter URL" />
          <input name="linkedin" defaultValue={social.linkedin || ""} className="admin-input" placeholder="LinkedIn URL" />
          <input name="github" defaultValue={social.github || ""} className="admin-input" placeholder="GitHub URL" />
        </div>
        <div className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Header / footer</h2>
          <input name="cta_label" defaultValue={header.ctaLabel || ""} className="admin-input" placeholder="Header CTA label" />
          <input name="cta_href" defaultValue={header.ctaHref || ""} className="admin-input" placeholder="Header CTA href" />
          <input name="copyright" defaultValue={footer.copyright || ""} className="admin-input md:col-span-2" placeholder="Copyright" />
        </div>
        <button type="submit" className="btn-admin" disabled={saving}>
          {saving ? "Saving…" : "Save settings"}
        </button>
      </form>
    </>
  );
}

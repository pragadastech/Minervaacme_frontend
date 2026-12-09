"use client";

import { useEffect, useState } from "react";
import AdminTopbar from "@/components/admin/shell/AdminTopbar";
import { getLanding, updateLanding, uploadMedia } from "@/lib/api/admin";
import { useAuthStore } from "@/store/auth";

const emptyLanding = {
  hero: {
    eyebrow: "",
    headline: "",
    subheadline: "",
    image_url: "",
    primary_cta_label: "View products",
    primary_cta_href: "#products",
    secondary_cta_label: "See the people",
    secondary_cta_href: "#people",
  },
  products: {
    eyebrow: "Products",
    title: "What we build",
    subtitle: "",
  },
  people: {
    eyebrow: "People",
    title: "Dedicated to people",
    subtitle: "",
  },
  contact: {
    eyebrow: "",
    title: "Get in touch",
    content: "",
  },
  about: {
    eyebrow: "About us",
    title: "Our story",
    content: "",
    image_url: "",
  },
  vision: {
    eyebrow: "Vision",
    title: "Our vision",
    content: "",
  },
  mission: {
    eyebrow: "Mission",
    title: "Our mission",
    content: "",
  },
};

function normalizeLanding(data = {}) {
  return {
    ...emptyLanding,
    ...data,
    hero: { ...emptyLanding.hero, ...(data.hero || {}) },
    products: { ...emptyLanding.products, ...(data.products || {}) },
    people: { ...emptyLanding.people, ...(data.people || {}) },
    contact: { ...emptyLanding.contact, ...(data.contact || {}) },
    about: { ...emptyLanding.about, ...(data.about || {}) },
    vision: { ...emptyLanding.vision, ...(data.vision || {}) },
    mission: { ...emptyLanding.mission, ...(data.mission || {}) },
  };
}

export default function LandingAdminPage() {
  const token = useAuthStore((s) => s.accessToken);
  const [landing, setLanding] = useState(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState("");

  useEffect(() => {
    if (!token) return;
    getLanding(token)
      .then((res) => setLanding(normalizeLanding(res.data)))
      .catch((err) => setMessage(err.message));
  }, [token]);

  function setSection(section, field, value) {
    setLanding((prev) => {
      const base = normalizeLanding(prev);
      return {
        ...base,
        [section]: {
          ...base[section],
          [field]: value,
        },
      };
    });
  }

  async function onUpload(e, section, field = "image_url") {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(section);
    setMessage("");
    try {
      const res = await uploadMedia(token, file, {
        alt_text: landing?.[section]?.title || landing?.[section]?.headline || section,
        category: "landing",
      });
      setSection(section, field, res.data.url);
      setMessage(`${section === "about" ? "About" : "Hero"} image uploaded`);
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
    setMessage("");
    try {
      // Always send a fully normalized payload so vision/mission are included
      const payload = normalizeLanding(landing);
      const res = await updateLanding(token, { landing_config: payload });
      setLanding(normalizeLanding(res.data));
      setMessage("Content saved — refresh the site to see it");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!landing) {
    return (
      <>
        <AdminTopbar title="Landing page" />
        <div className="p-6 text-admin-muted">Loading…</div>
      </>
    );
  }

  return (
    <>
      <AdminTopbar title="Landing page" />
      <form onSubmit={onSubmit} className="admin-page">
        <p className="max-w-2xl text-sm text-admin-muted">
          Control hero, About Us, products, people, and contact section text from
          here. Product and people items still come from their own admin pages.
        </p>
        {message && <p className="text-sm text-admin-accent">{message}</p>}

        <section className="admin-panel space-y-4 p-5">
          <h2 className="font-medium text-chalk">Hero</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="admin-input"
              placeholder="Eyebrow (optional)"
              value={landing.hero.eyebrow}
              onChange={(e) => setSection("hero", "eyebrow", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Headline"
              value={landing.hero.headline}
              onChange={(e) => setSection("hero", "headline", e.target.value)}
            />
            <textarea
              className="admin-input md:col-span-2 min-h-[96px]"
              placeholder="Supporting text"
              value={landing.hero.subheadline}
              onChange={(e) => setSection("hero", "subheadline", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Primary button label"
              value={landing.hero.primary_cta_label}
              onChange={(e) => setSection("hero", "primary_cta_label", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Primary button link"
              value={landing.hero.primary_cta_href}
              onChange={(e) => setSection("hero", "primary_cta_href", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Secondary button label"
              value={landing.hero.secondary_cta_label}
              onChange={(e) => setSection("hero", "secondary_cta_label", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Secondary button link"
              value={landing.hero.secondary_cta_href}
              onChange={(e) => setSection("hero", "secondary_cta_href", e.target.value)}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_220px] md:items-start">
            <div>
              <label className="mb-1.5 block text-xs text-admin-muted">Hero image</label>
              <input
                className="admin-input"
                placeholder="Image URL"
                value={landing.hero.image_url}
                onChange={(e) => setSection("hero", "image_url", e.target.value)}
              />
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm text-admin-accent">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onUpload(e, "hero")}
                />
                {uploading === "hero" ? "Uploading…" : "Upload image"}
              </label>
            </div>
            {landing.hero.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={landing.hero.image_url}
                alt="Hero preview"
                className="h-36 w-full rounded-lg object-cover"
              />
            ) : (
              <div className="flex h-36 items-center justify-center rounded-lg border border-dashed border-admin-border text-xs text-admin-muted">
                No image
              </div>
            )}
          </div>
        </section>

        <section className="admin-panel space-y-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-medium text-chalk">About Us section</h2>
            <a href="/#about" target="_blank" rel="noreferrer" className="text-xs text-admin-accent">
              Open #about →
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="admin-input"
              placeholder="Eyebrow"
              value={landing.about.eyebrow}
              onChange={(e) => setSection("about", "eyebrow", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Title"
              value={landing.about.title}
              onChange={(e) => setSection("about", "title", e.target.value)}
            />
            <textarea
              className="admin-input md:col-span-2 min-h-[140px]"
              placeholder="About story / description"
              value={landing.about.content}
              onChange={(e) => setSection("about", "content", e.target.value)}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-[1fr_220px] md:items-start">
            <div>
              <label className="mb-1.5 block text-xs text-admin-muted">About image</label>
              <input
                className="admin-input"
                placeholder="Image URL"
                value={landing.about.image_url}
                onChange={(e) => setSection("about", "image_url", e.target.value)}
              />
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm text-admin-accent">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onUpload(e, "about")}
                />
                {uploading === "about" ? "Uploading…" : "Upload image"}
              </label>
            </div>
            {landing.about.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={landing.about.image_url}
                alt="About preview"
                className="h-36 w-full rounded-lg object-cover"
              />
            ) : (
              <div className="flex h-36 items-center justify-center rounded-lg border border-dashed border-admin-border text-xs text-admin-muted">
                No image
              </div>
            )}
          </div>
        </section>

        <section className="admin-panel space-y-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-medium text-chalk">Vision section</h2>
            <a href="/#vision" target="_blank" rel="noreferrer" className="text-xs text-admin-accent">
              Open #vision →
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="admin-input"
              placeholder="Eyebrow"
              value={landing.vision.eyebrow}
              onChange={(e) => setSection("vision", "eyebrow", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Title"
              value={landing.vision.title}
              onChange={(e) => setSection("vision", "title", e.target.value)}
            />
            <textarea
              className="admin-input md:col-span-2 min-h-[120px]"
              placeholder="Vision description"
              value={landing.vision.content}
              onChange={(e) => setSection("vision", "content", e.target.value)}
            />
          </div>
        </section>

        <section className="admin-panel space-y-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-medium text-chalk">Mission section</h2>
            <a href="/#mission" target="_blank" rel="noreferrer" className="text-xs text-admin-accent">
              Open #mission →
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="admin-input"
              placeholder="Eyebrow"
              value={landing.mission.eyebrow}
              onChange={(e) => setSection("mission", "eyebrow", e.target.value)}
            />
            <input
              className="admin-input"
              placeholder="Title"
              value={landing.mission.title}
              onChange={(e) => setSection("mission", "title", e.target.value)}
            />
            <textarea
              className="admin-input md:col-span-2 min-h-[120px]"
              placeholder="Mission description"
              value={landing.mission.content}
              onChange={(e) => setSection("mission", "content", e.target.value)}
            />
          </div>
        </section>

        <section className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Products section</h2>
          <input
            className="admin-input"
            placeholder="Eyebrow"
            value={landing.products.eyebrow}
            onChange={(e) => setSection("products", "eyebrow", e.target.value)}
          />
          <input
            className="admin-input"
            placeholder="Title"
            value={landing.products.title}
            onChange={(e) => setSection("products", "title", e.target.value)}
          />
          <textarea
            className="admin-input md:col-span-2 min-h-[80px]"
            placeholder="Subtitle"
            value={landing.products.subtitle}
            onChange={(e) => setSection("products", "subtitle", e.target.value)}
          />
        </section>

        <section className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">People section</h2>
          <input
            className="admin-input"
            placeholder="Eyebrow"
            value={landing.people.eyebrow}
            onChange={(e) => setSection("people", "eyebrow", e.target.value)}
          />
          <input
            className="admin-input"
            placeholder="Title"
            value={landing.people.title}
            onChange={(e) => setSection("people", "title", e.target.value)}
          />
          <textarea
            className="admin-input md:col-span-2 min-h-[80px]"
            placeholder="Subtitle"
            value={landing.people.subtitle}
            onChange={(e) => setSection("people", "subtitle", e.target.value)}
          />
        </section>

        <section className="admin-panel grid gap-4 p-5 md:grid-cols-2">
          <h2 className="md:col-span-2 font-medium text-chalk">Contact section</h2>
          <input
            className="admin-input"
            placeholder="Eyebrow"
            value={landing.contact.eyebrow}
            onChange={(e) => setSection("contact", "eyebrow", e.target.value)}
          />
          <input
            className="admin-input"
            placeholder="Title"
            value={landing.contact.title}
            onChange={(e) => setSection("contact", "title", e.target.value)}
          />
          <textarea
            className="admin-input md:col-span-2 min-h-[96px]"
            placeholder="Supporting text"
            value={landing.contact.content}
            onChange={(e) => setSection("contact", "content", e.target.value)}
          />
        </section>

        <button type="submit" className="btn-admin" disabled={saving}>
          {saving ? "Saving…" : "Save content"}
        </button>
      </form>
    </>
  );
}

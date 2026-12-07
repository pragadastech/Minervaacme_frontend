"use client";

import { useState } from "react";
import Reveal from "@/components/public/shared/Reveal";
import { submitContact } from "@/lib/api/public";

export default function ContactSection({ section }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      await submitContact({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone") || null,
        subject: form.get("subject") || null,
        message: form.get("message"),
      });
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong");
    }
  }

  return (
    <section className="section-pad">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal variant="left">
          {section.subtitle && (
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-accent">
              {section.subtitle}
            </p>
          )}
          {section.title && (
            <h2 className="display text-3xl font-semibold md:text-5xl">
              {section.title}
            </h2>
          )}
          {section.content && (
            <p className="mt-4 max-w-md text-muted md:text-lg md:leading-8">
              {section.content}
            </p>
          )}
        </Reveal>
        <Reveal delay={0.1} variant="right">
          <form
            onSubmit={onSubmit}
            className="space-y-4 border border-border bg-surface p-6 shadow-[0_20px_60px_-40px_rgba(11,15,20,0.35)] md:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <input name="name" required placeholder="Name" className="input-field" />
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className="input-field"
              />
            </div>
            <input name="phone" placeholder="Phone (optional)" className="input-field" />
            <input name="subject" placeholder="Subject" className="input-field" />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Message"
              className="input-field"
            />
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send message"}
            </button>
            {status === "success" && (
              <p className="text-sm text-accent">Message sent. We will be in touch.</p>
            )}
            {status === "error" && <p className="text-sm text-red-600">{error}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

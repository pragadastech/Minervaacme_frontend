"use client";

import { ArrowDown } from "lucide-react";

export default function HeroSection({
  eyebrow = "",
  brand = "Minerva Acme",
  tagline = "",
  imageUrl = null,
  primaryCtaLabel = "View products",
  primaryCtaHref = "#products",
  secondaryCtaLabel = "Meet the people",
  secondaryCtaHref = "#people",
}) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-chalk">
      <div className="absolute inset-0" aria-hidden>
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full scale-105 object-cover object-[center_28%]"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(ellipse at 70% 20%, #1FA89A 0%, transparent 42%), linear-gradient(150deg, #071018 0%, #0F3D39 55%, #0D9488 120%)",
            }}
          />
        )}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,12,18,0.42) 0%, rgba(7,12,18,0.28) 35%, rgba(7,12,18,0.78) 72%, rgba(7,12,18,0.96) 100%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 15% 80%, rgba(13,148,136,0.28), transparent 42%), radial-gradient(ellipse at 90% 10%, rgba(255,255,255,0.12), transparent 28%)",
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl opacity-40"
        aria-hidden
      />

      <div className="relative z-10 container-site w-full pb-24 pt-36 md:pb-28 md:pt-44">
        <div className="max-w-5xl">
          {eyebrow ? (
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.32em] text-white/65">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="display text-[clamp(3.4rem,12vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
            {brand}
          </h1>

          {tagline ? (
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/78 md:text-xl md:leading-8">
              {tagline}
            </p>
          ) : null}

          <div className="mt-11 flex flex-wrap items-center gap-3">
            {primaryCtaLabel ? (
              <a
                href={primaryCtaHref || "#products"}
                className="btn-primary bg-chalk text-ink hover:brightness-95"
              >
                {primaryCtaLabel}
              </a>
            ) : null}
            {secondaryCtaLabel ? (
              <a
                href={secondaryCtaHref || "#people"}
                className="inline-flex items-center rounded-theme border border-white/35 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/60 hover:bg-white/10"
              >
                {secondaryCtaLabel}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <a
        href={primaryCtaHref || "#products"}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/55 transition hover:text-white"
        aria-label="Scroll to content"
      >
        <span>Explore</span>
        <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
      </a>
    </section>
  );
}

"use client";

import { ArrowDown } from "lucide-react";
import ScrollLink from "@/components/public/shared/ScrollLink";

/** Force CTA hrefs to the same "/#section" targets the navbar uses. */
function heroSectionHref(href, fallbackId) {
  const raw = String(href || "").trim().toLowerCase();
  if (
    raw.includes("dedication") ||
    raw.includes("people") ||
    raw.includes("#people")
  ) {
    return "/#people";
  }
  if (raw.includes("product") || raw.includes("#products")) {
    return "/#products";
  }
  if (raw.includes("about") || raw.includes("#about")) {
    return "/#about";
  }
  if (raw.includes("contact") || raw.includes("#contact")) {
    return "/#contact";
  }
  if (raw.includes("#")) {
    const hash = raw.slice(raw.indexOf("#"));
    return `/${hash.replace("#dedication", "#people")}`;
  }
  return `/#${fallbackId}`;
}

function normalizeSecondaryLabel(label) {
  const value = (label || "").trim();
  if (!value) return "See the people";
  if (/dedication/i.test(value)) {
    return value.replace(/dedication/gi, "people");
  }
  return value;
}

export default function HeroSection({
  eyebrow = "",
  brand = "Minerva Acme",
  tagline = "",
  imageUrl = null,
  primaryCtaLabel = "View products",
  primaryCtaHref = "/#products",
  secondaryCtaLabel = "See the people",
  secondaryCtaHref = "/#people",
}) {
  // Always the same targets as navbar hash links
  const primaryHref = heroSectionHref(primaryCtaHref, "products");
  const secondaryHref = heroSectionHref(secondaryCtaHref, "people");
  const secondaryLabel = normalizeSecondaryLabel(
    secondaryCtaLabel || "See the people"
  );

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-chalk">
      <div className="absolute inset-0" aria-hidden>
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full scale-105 object-cover object-[center_22%] sm:object-[center_28%]"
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
        className="pointer-events-none absolute -left-24 top-24 hidden h-72 w-72 rounded-full bg-accent/25 blur-3xl opacity-40 sm:block"
        aria-hidden
      />

      <div className="relative z-10 container-site w-full pb-20 pt-28 sm:pb-24 sm:pt-36 md:pb-28 md:pt-44">
        <div className="max-w-5xl">
          {eyebrow ? (
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-white/65 sm:mb-5 sm:text-xs sm:tracking-[0.32em]">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="display text-[clamp(2.35rem,11vw,6.75rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
            {brand}
          </h1>

          {tagline ? (
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/78 sm:mt-7 sm:text-base md:text-xl md:leading-8">
              {tagline}
            </p>
          ) : null}

          <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-11 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center">
            {primaryCtaLabel ? (
              <ScrollLink
                href={primaryHref}
                className="btn-primary bg-chalk text-ink hover:brightness-95"
              >
                {primaryCtaLabel}
              </ScrollLink>
            ) : null}
            {secondaryLabel ? (
              <ScrollLink
                href={secondaryHref}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-theme border border-white/35 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/60 hover:bg-white/10 sm:w-auto"
              >
                {secondaryLabel}
              </ScrollLink>
            ) : null}
          </div>
        </div>
      </div>

      <ScrollLink
        href={primaryHref}
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/55 transition hover:text-white sm:bottom-7"
        aria-label="Scroll to content"
      >
        <span className="hidden sm:inline">Explore</span>
        <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
      </ScrollLink>
    </section>
  );
}

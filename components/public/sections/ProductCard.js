"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/public/shared/Reveal";

export default function ProductCard({ product, index = 0 }) {
  const description = product.summary || product.description;
  const detailsHref = product.slug ? `/products/${product.slug}` : "/#products";
  const openUrl = product.product_url || "";

  return (
    <Reveal delay={index * 0.08} variant="scale" className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden bg-surface transition duration-300 hover:-translate-y-1.5">
        <Link
          href={detailsHref}
          className="relative aspect-[5/4] overflow-hidden bg-[#d9e4e1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {product.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image_url}
              alt={product.title}
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted">
              No image
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-70" />
          <div className="absolute left-4 top-4 rounded-full bg-chalk/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
            Product
          </div>
        </Link>

        <div className="flex flex-1 flex-col border border-t-0 border-border px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
          <Link href={detailsHref} className="min-w-0">
            <h3 className="display text-xl font-semibold leading-tight tracking-tight transition hover:text-accent sm:text-2xl">
              {product.title}
            </h3>
          </Link>
          {description ? (
            <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">
              {description}
            </p>
          ) : (
            <div className="flex-1" />
          )}

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {openUrl ? (
              <a
                href={openUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5"
              >
                Open
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            ) : null}
            <Link
              href={detailsHref}
              className="btn-secondary inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5"
            >
              View details
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/public/shared/Reveal";

export default function ProductCard({ product, index = 0 }) {
  const description = product.summary || product.description;
  const href = product.slug ? `/products/${product.slug}` : "#products";

  return (
    <Reveal delay={index * 0.08} variant="scale" className="h-full">
      <Link
        href={href}
        className="group relative flex h-full flex-col overflow-hidden bg-surface transition duration-300 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <article className="flex h-full flex-col">
          <div className="relative aspect-[5/4] overflow-hidden bg-[#d9e4e1]">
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
          </div>

          <div className="flex flex-1 flex-col border border-t-0 border-border px-6 pb-6 pt-5">
            <h3 className="display text-2xl font-semibold leading-tight tracking-tight">
              {product.title}
            </h3>
            {description ? (
              <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">
                {description}
              </p>
            ) : (
              <div className="flex-1" />
            )}

            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition group-hover:gap-3">
              View details
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}

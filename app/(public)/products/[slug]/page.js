import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/public/shared/Reveal";
import { getProduct, getProducts, getWebsite } from "@/lib/api/public";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const product = await getProduct(slug);
    return {
      title: product.title,
      description: product.summary || product.description || product.title,
    };
  } catch {
    return { title: "Product" };
  }
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;

  let product = null;
  let related = [];
  let brand = "Minerva Acme";

  try {
    const [item, all, website] = await Promise.all([
      getProduct(slug),
      getProducts(),
      getWebsite().catch(() => null),
    ]);
    product = item;
    brand = website?.site_title || brand;
    related = (all || []).filter((p) => p.slug !== slug).slice(0, 3);
  } catch {
    notFound();
  }

  if (!product) notFound();

  const features = Array.isArray(product.features)
    ? product.features.filter(Boolean)
    : [];
  const gallery = Array.isArray(product.gallery)
    ? product.gallery.filter(Boolean)
    : [];
  const summary = (product.summary || "").trim();
  const description = (product.description || "").trim();
  // Single body copy — avoid duplicating the same text under "About this product"
  const body = summary || description;

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 90% 8%, rgba(13,148,136,0.12), transparent 34%), radial-gradient(circle at 8% 70%, rgba(11,15,20,0.04), transparent 42%)",
        }}
        aria-hidden
      />

      <div className="relative container-site pb-12 pt-20 sm:pb-14 sm:pt-24 md:pt-28">
        <Reveal>
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to products
          </Link>
        </Reveal>

        <div className="mt-5 flex flex-col gap-6 sm:mt-6 lg:flex-row lg:items-start lg:gap-8">
          <Reveal
            variant="left"
            className="w-full max-w-md shrink-0 lg:w-[380px] lg:max-w-[380px] xl:w-[420px] xl:max-w-[420px]"
          >
            <div className="overflow-hidden bg-[#d9e4e1]">
              <div className="aspect-[4/5] md:aspect-[5/6]">
                {product.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image_url}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(145deg, #0B0F14 0%, #134E4A 55%, #0D9488 140%)",
                    }}
                  >
                    <span className="display text-3xl font-semibold text-white/80">
                      {brand}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {gallery.length > 0 ? (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {gallery.slice(0, 6).map((url, index) => (
                  <div
                    key={`${url}-${index}`}
                    className="aspect-square overflow-hidden bg-[#d9e4e1]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </Reveal>

          <Reveal variant="right" className="min-w-0 flex-1 lg:sticky lg:top-24">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
              Product
            </p>
            <h1 className="display text-[2rem] font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              {product.title}
            </h1>

            {body ? (
              <p className="mt-3 whitespace-pre-wrap text-[15px] leading-7 text-muted sm:mt-4 sm:text-base sm:leading-7">
                {body}
              </p>
            ) : null}

            {features.length > 0 ? (
              <div className="mt-5 border-t border-border pt-5">
                <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-ink">
                  Highlights
                </h2>
                <ul className="mt-3 space-y-2">
                  {features.map((feature, index) => {
                    const label =
                      typeof feature === "string"
                        ? feature
                        : feature?.title || feature?.label || String(feature);
                    return (
                      <li key={`${label}-${index}`} className="flex gap-2.5 text-sm text-muted">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                        <span className="leading-6">{label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              {product.product_url ? (
                <a
                  href={product.product_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Open
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              ) : null}
              <a href="/#contact" className="btn-secondary">
                Ask about this product
              </a>
            </div>
          </Reveal>
        </div>

        {related.length > 0 ? (
          <section className="mt-12 border-t border-border pt-10 sm:mt-14 sm:pt-12">
            <Reveal>
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
                More from {brand}
              </p>
              <h2 className="display text-2xl font-semibold sm:text-3xl">
                Other products
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.06}>
                  <Link
                    href={`/products/${item.slug}`}
                    className="group block overflow-hidden bg-surface transition hover:-translate-y-1"
                  >
                    <div className="aspect-[5/4] overflow-hidden bg-[#d9e4e1]">
                      {item.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-muted">
                          No image
                        </div>
                      )}
                    </div>
                    <div className="border border-t-0 border-border px-4 py-3">
                      <h3 className="display text-lg font-semibold">{item.title}</h3>
                      {(item.summary || item.description) && (
                        <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                          {item.summary || item.description}
                        </p>
                      )}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}

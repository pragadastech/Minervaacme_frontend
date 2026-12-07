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
  const summary = product.summary || "";
  const description = product.description || "";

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

      <div className="relative container-site section-pad pt-28 md:pt-36">
        <Reveal>
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to products
          </Link>
        </Reveal>

        <div className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal variant="left">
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
              <div className="mt-4 grid grid-cols-3 gap-3">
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

          <Reveal variant="right" className="lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              Product
            </p>
            <h1 className="display text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
              {product.title}
            </h1>

            {summary ? (
              <p className="mt-5 text-lg leading-8 text-muted">{summary}</p>
            ) : null}

            {description ? (
              <div className="mt-8 border-t border-border pt-8">
                <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-ink">
                  About this product
                </h2>
                <p className="mt-4 whitespace-pre-wrap text-base leading-7 text-muted md:leading-8">
                  {description}
                </p>
              </div>
            ) : null}

            {features.length > 0 ? (
              <div className="mt-8 border-t border-border pt-8">
                <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-ink">
                  Highlights
                </h2>
                <ul className="mt-5 space-y-3">
                  {features.map((feature, index) => {
                    const label =
                      typeof feature === "string"
                        ? feature
                        : feature?.title || feature?.label || String(feature);
                    return (
                      <li key={`${label}-${index}`} className="flex gap-3 text-muted">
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

            <div className="mt-10 flex flex-wrap gap-3">
              {product.product_url ? (
                <a
                  href={product.product_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Open application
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
          <section className="mt-20 border-t border-border pt-14 md:mt-28">
            <Reveal>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">
                More from {brand}
              </p>
              <h2 className="display text-3xl font-semibold md:text-4xl">
                Other products
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                    <div className="border border-t-0 border-border px-5 py-4">
                      <h3 className="display text-xl font-semibold">{item.title}</h3>
                      {(item.summary || item.description) && (
                        <p className="mt-2 line-clamp-2 text-sm text-muted">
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

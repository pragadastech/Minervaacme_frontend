import { getPeople, getProducts, getWebsite } from "@/lib/api/public";
import Reveal from "@/components/public/shared/Reveal";
import AboutSection from "@/components/public/sections/AboutSection";
import ContactSection from "@/components/public/sections/ContactSection";
import HeroSection from "@/components/public/sections/HeroSection";
import ProductCard from "@/components/public/sections/ProductCard";
import PersonSpotlight from "@/components/public/sections/PersonSpotlight";

export async function generateMetadata() {
  try {
    const website = await getWebsite();
    const seo = website?.default_seo || {};
    const landing = website?.landing_config || {};
    return {
      title:
        seo.meta_title ||
        landing?.hero?.headline ||
        website?.site_title ||
        "Minerva Acme",
      description:
        seo.meta_description ||
        landing?.hero?.subheadline ||
        website?.tagline ||
        "Products and people that define Minerva Acme",
    };
  } catch {
    return { title: "Minerva Acme" };
  }
}

export default async function HomePage() {
  let website = {
    site_title: "Minerva Acme",
    tagline: "Products and people that define Minerva Acme",
    landing_config: {},
  };
  let products = [];
  let people = [];

  try {
    [website, products, people] = await Promise.all([
      getWebsite(),
      getProducts(),
      getPeople(),
    ]);
  } catch {
    // Keep empty-state friendly landing if API is temporarily unavailable
  }

  const brand = website?.site_title || "Minerva Acme";
  const landing = website?.landing_config || {};
  const hero = landing.hero || {};
  const aboutCopy = landing.about || {};
  const productsCopy = landing.products || {};
  const peopleCopy = landing.people || {};
  const contactCopy = landing.contact || {};

  const heroHeadline = hero.headline || brand;
  const heroSubheadline =
    hero.subheadline ||
    website?.tagline ||
    "Products and people that define Minerva Acme";
  const heroImage =
    hero.image_url ||
    people.find((person) => person.photo_url)?.photo_url ||
    products.find((product) => product.image_url)?.image_url ||
    null;

  return (
    <>
      <HeroSection
        eyebrow={hero.eyebrow || ""}
        brand={heroHeadline}
        tagline={heroSubheadline}
        imageUrl={heroImage}
        primaryCtaLabel={hero.primary_cta_label || "View products"}
        primaryCtaHref={hero.primary_cta_href || "#products"}
        secondaryCtaLabel={hero.secondary_cta_label || "Meet the people"}
        secondaryCtaHref={hero.secondary_cta_href || "#people"}
      />

      <AboutSection
        brand={brand}
        eyebrow={aboutCopy.eyebrow || "About us"}
        title={aboutCopy.title || "Our story"}
        content={aboutCopy.content || ""}
        imageUrl={aboutCopy.image_url || ""}
      />

      <section className="section-pad">
        <div className="container-site">
          <div
            id="products"
            className="flex scroll-mt-20 flex-col gap-6 md:scroll-mt-24 md:flex-row md:items-end md:justify-between"
          >
            <Reveal className="max-w-2xl">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">
                {productsCopy.eyebrow || "Products"}
              </p>
              <h2 className="display text-3xl font-semibold md:text-5xl">
                {productsCopy.title || "What we build"}
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md md:text-right">
              <p className="text-muted">
                {productsCopy.subtitle ||
                  `Applications and offerings from ${brand}, shaped with care and purpose.`}
              </p>
            </Reveal>
          </div>

          {products.length ? (
            <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-muted">
              No products published yet. Add them in the admin portal under
              Products.
            </p>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 85% 15%, rgba(13,148,136,0.10), transparent 35%), radial-gradient(circle at 10% 80%, rgba(11,15,20,0.04), transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative container-site section-pad">
          <Reveal
            id="people"
            className="mx-auto max-w-3xl scroll-mt-20 text-center md:scroll-mt-24"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              {peopleCopy.eyebrow || "People"}
            </p>
            <h2 className="display text-3xl font-semibold md:text-5xl">
              {peopleCopy.title || "Dedicated to people"}
            </h2>
            <p className="mt-3 text-muted md:text-lg md:leading-7">
              {peopleCopy.subtitle || `The people behind and around ${brand}.`}
            </p>
          </Reveal>

          {people.length ? (
            <div className="mt-12 space-y-12 md:mt-16 md:space-y-16">
              {people.map((person, index) => (
                <PersonSpotlight
                  key={person.id}
                  person={person}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-center text-muted">
              No people published yet. Add them in the admin portal under
              People.
            </p>
          )}
        </div>
      </section>

      <div id="contact" className="scroll-mt-20 md:scroll-mt-24">
        <ContactSection
          section={{
            title: contactCopy.title || "Get in touch",
            subtitle: contactCopy.eyebrow || brand,
            content:
              contactCopy.content ||
              `Have a question about ${brand}? Send a message and we’ll get back to you.`,
            config: {},
          }}
        />
      </div>
    </>
  );
}

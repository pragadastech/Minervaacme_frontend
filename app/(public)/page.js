import { getPeople, getProducts, getWebsite } from "@/lib/api/public";
import Reveal from "@/components/public/shared/Reveal";
import AboutSection from "@/components/public/sections/AboutSection";
import ContactSection from "@/components/public/sections/ContactSection";
import HeroSection from "@/components/public/sections/HeroSection";
import ProductCard from "@/components/public/sections/ProductCard";
import PersonSpotlight from "@/components/public/sections/PersonSpotlight";
import VisionMissionSection from "@/components/public/sections/VisionMissionSection";

export const dynamic = "force-dynamic";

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
  const visionCopy = landing.vision || {};
  const missionCopy = landing.mission || {};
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
        primaryCtaHref={hero.primary_cta_href || "/#products"}
        secondaryCtaLabel={
          (hero.secondary_cta_label || "See the people").replace(
            /dedication/gi,
            "people"
          )
        }
        secondaryCtaHref={hero.secondary_cta_href || "/#people"}
      />

      <AboutSection
        brand={brand}
        eyebrow={aboutCopy.eyebrow || "About us"}
        title={aboutCopy.title || "Our story"}
        content={aboutCopy.content || ""}
        imageUrl={aboutCopy.image_url || ""}
      />

      <VisionMissionSection vision={visionCopy} mission={missionCopy} />

      <section id="products" className="section-pad">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
                {productsCopy.eyebrow || "Products"}
              </p>
              <h2 className="display text-[2rem] font-semibold sm:text-3xl md:text-5xl">
                {productsCopy.title || "What we build"}
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md md:text-right">
              <p className="text-[15px] text-muted sm:text-base">
                {productsCopy.subtitle ||
                  `Applications and offerings from ${brand}, shaped with care and purpose.`}
              </p>
            </Reveal>
          </div>

          {products.length ? (
            <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 md:mt-14 md:gap-7 xl:grid-cols-3">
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

      <section
        id="people"
        data-section="people"
        className="relative overflow-hidden border-y border-border bg-surface"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 85% 15%, rgba(13,148,136,0.10), transparent 35%), radial-gradient(circle at 10% 80%, rgba(11,15,20,0.04), transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative container-site section-pad">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
              {peopleCopy.eyebrow || "People"}
            </p>
            <h2 className="display text-[2rem] font-semibold sm:text-3xl md:text-5xl">
              {peopleCopy.title || "Dedicated to people"}
            </h2>
            <p className="mt-3 text-[15px] text-muted sm:text-base md:text-lg md:leading-7">
              {peopleCopy.subtitle || `The people behind and around ${brand}.`}
            </p>
          </Reveal>

          {people.length ? (
            <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10 md:mt-12 md:space-y-12">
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
    </>
  );
}

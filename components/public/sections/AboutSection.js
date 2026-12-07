import Reveal from "@/components/public/shared/Reveal";

export default function AboutSection({
  brand = "Minerva Acme",
  eyebrow = "About us",
  title = "Our story",
  content = "",
  imageUrl = "",
}) {
  const body =
    content ||
    `${brand} is built around products and people — the applications we create and the family that gives them meaning.`;

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 85% 10%, rgba(13,148,136,0.12), transparent 35%), radial-gradient(circle at 10% 80%, rgba(11,15,20,0.04), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative container-site section-pad">
        <div
          id="about"
          className="grid scroll-mt-20 items-center gap-10 md:scroll-mt-24 md:grid-cols-[0.9fr_1.1fr] md:gap-14"
        >
          <Reveal variant="left" className="order-2 md:order-1">
            <div className="aspect-[4/5] max-w-md overflow-hidden bg-[#d9e4e1] md:max-w-none">
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-full items-center justify-center text-sm text-muted"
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
          </Reveal>

          <Reveal variant="right" className="order-1 md:order-2">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              {eyebrow}
            </p>
            <h2 className="display text-3xl font-semibold tracking-tight md:text-5xl">
              {title}
            </h2>
            <p className="mt-6 whitespace-pre-wrap text-base leading-7 text-muted md:text-lg md:leading-8">
              {body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

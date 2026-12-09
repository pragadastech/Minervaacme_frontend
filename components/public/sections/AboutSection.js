import Reveal from "@/components/public/shared/Reveal";
import { toParagraphs } from "@/lib/formatText";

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
  const paragraphs = toParagraphs(body);

  return (
    <section id="about" className="relative overflow-hidden border-b border-border">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 85% 10%, rgba(13,148,136,0.12), transparent 35%), radial-gradient(circle at 10% 80%, rgba(11,15,20,0.04), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative container-site section-pad">
        <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-[300px_1fr] md:gap-12 lg:grid-cols-[340px_1fr] lg:gap-14">
          <Reveal variant="left" className="order-2 md:order-1">
            <div className="mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden bg-[#d9e4e1] sm:max-w-[300px] md:mx-0 md:max-w-none">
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
                  <span className="display text-2xl font-semibold text-white/80 sm:text-3xl">
                    {brand}
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal variant="right" className="order-1 md:order-2">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
              {eyebrow}
            </p>
            <h2 className="display text-[2rem] font-semibold tracking-tight sm:text-3xl md:text-5xl">
              {title}
            </h2>
            <div className="mt-3 space-y-2 text-[15px] leading-6 text-muted sm:mt-4 sm:text-base sm:leading-7 md:text-lg md:leading-7">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

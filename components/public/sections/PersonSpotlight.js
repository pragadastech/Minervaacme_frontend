"use client";

import Reveal from "@/components/public/shared/Reveal";
import { toParagraphs } from "@/lib/formatText";

export default function PersonSpotlight({ person, index = 0 }) {
  const reverse = index % 2 === 1;
  const relationship = person.relationship || person.role_title || "Family";
  const paragraphs = toParagraphs(person.bio);

  return (
    <Reveal delay={index * 0.08} variant={reverse ? "right" : "left"}>
      <article
        className={`flex flex-col items-center gap-4 text-center sm:gap-6 md:items-center md:gap-8 md:text-left ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        <div className="relative w-full max-w-[160px] shrink-0 sm:max-w-[180px] md:w-[200px] md:max-w-[200px]">
          <div className="absolute -inset-2 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(13,148,136,0.16),transparent_55%)]" />
          <div className="aspect-[3/4] overflow-hidden bg-[#d9e4e1]">
            {person.photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={person.photo_url}
                alt={person.full_name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">
                Photo coming soon
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1 py-0">
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-accent sm:text-xs">
            {relationship}
          </p>
          <h3 className="display text-[1.65rem] font-semibold leading-[1.15] tracking-tight sm:text-2xl md:text-4xl">
            {person.full_name}
          </h3>
          {paragraphs.length ? (
            <div className="mt-2 space-y-1.5 text-sm leading-6 text-muted md:text-[15px] md:leading-[1.45]">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

import Reveal from "@/components/public/shared/Reveal";
import { toParagraphs } from "@/lib/formatText";

function StatementCard({ id, eyebrow, title, content, delay = 0 }) {
  const paragraphs = toParagraphs(content);

  return (
    <Reveal delay={delay} className="h-full">
      <article
        id={id}
        className="flex h-full scroll-mt-24 flex-col border border-border bg-surface px-5 py-6 sm:px-7 sm:py-8 md:scroll-mt-28"
      >
        {eyebrow ? (
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="display text-[1.75rem] font-semibold tracking-tight sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {paragraphs.length ? (
          <div className="mt-3 space-y-2 text-[15px] leading-6 text-muted sm:mt-4 sm:text-base sm:leading-7">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        ) : null}
      </article>
    </Reveal>
  );
}

export default function VisionMissionSection({ vision = {}, mission = {} }) {
  const visionTitle = vision.title || "Our vision";
  const missionTitle = mission.title || "Our mission";
  const visionContent =
    vision.content ||
    "To build products and communities that help people grow with clarity, confidence, and care.";
  const missionContent =
    mission.content ||
    "We create meaningful applications and spaces that strengthen learning, connection, and purpose.";

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 12% 20%, rgba(13,148,136,0.10), transparent 36%), radial-gradient(circle at 88% 70%, rgba(11,15,20,0.04), transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative container-site section-pad">
        <div className="grid items-stretch gap-5 sm:gap-6 md:grid-cols-2 md:gap-8">
          <StatementCard
            id="vision"
            eyebrow={vision.eyebrow || "Vision"}
            title={visionTitle}
            content={visionContent}
          />
          <StatementCard
            id="mission"
            eyebrow={mission.eyebrow || "Mission"}
            title={missionTitle}
            content={missionContent}
            delay={0.08}
          />
        </div>
      </div>
    </section>
  );
}

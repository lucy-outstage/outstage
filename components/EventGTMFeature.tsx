import Link from "next/link";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { getCaseStudy } from "@/content/case-studies";

export default function EventGTMFeature() {
  const webSummit = getCaseStudy("web-summit");
  const mwc = getCaseStudy("mobile-world-congress");

  if (!webSummit || !mwc) return null;

  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="Event-led GTM"
          title="Conferences as compounding GTM systems."
          description="Web Summit and MWC are not media moments — they are ecosystem operating windows. We turn them into structured, measurable GTM activations."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {[webSummit, mwc].map((cs) => (
            <Link
              key={cs.slug}
              href={`/work/${cs.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-graphite/30 hover:shadow-[0_1px_2px_rgba(10,10,10,0.04),0_12px_32px_rgba(10,10,10,0.06)]"
            >
              <div className="relative h-44 overflow-hidden bg-gradient-to-br from-cream via-paper to-white">
                <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_30%_50%,rgba(99,91,255,0.10),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(99,91,255,0.06),transparent_40%)]" />
                <div className="relative flex h-full items-end p-6">
                  <div className="text-[28px] font-medium leading-none tracking-[-0.01em] text-ink">
                    {cs.company}
                  </div>
                </div>
                <div className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-2.5 py-1 text-[11px] font-medium text-graphite backdrop-blur-sm">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  Event-led GTM
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="text-[12px] font-medium uppercase tracking-[0.12em] text-mute">
                  {cs.industry}
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                  {cs.oneLineChallenge}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line-soft pt-5">
                  {cs.metrics.slice(0, 3).map((m) => (
                    <div key={m.label}>
                      <div className="text-[16px] font-medium leading-tight tracking-tight text-ink">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-tight text-mute">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 text-[13px] font-medium text-graphite transition-colors group-hover:text-ink">
                  Read activation →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { getCaseStudy } from "@/content/case-studies";

export default function EventGTMFeature() {
  const webSummit = getCaseStudy("web-summit");
  const mwc = getCaseStudy("mobile-world-congress");

  if (!webSummit || !mwc) return null;

  return (
    <section className="py-28 md:py-40">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Event-led GTM"
            title="Conferences as compounding GTM systems."
            description="Web Summit and MWC are not media moments — they are ecosystem operating windows. We turn them into structured, measurable GTM activations."
          />
        </Reveal>

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2">
          {[webSummit, mwc].map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 100}>
              <Link
                href={`/work/${cs.slug}`}
                className="lift group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white hover:border-graphite/25 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04),0_28px_60px_-28px_rgba(0,0,0,0.24)]"
              >
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-paper via-white to-paper">
                  <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_28%_45%,rgba(0,0,0,0.06),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(0,0,0,0.04),transparent_42%)]" />
                  <div className="relative flex h-full items-end p-7">
                    <div className="text-[34px] font-semibold leading-none tracking-[-0.03em] text-ink">
                      {cs.company}
                    </div>
                  </div>
                  <div className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-2.5 py-1 text-[11px] font-medium text-graphite backdrop-blur-sm">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink" />
                    Event-led GTM
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-mute">
                    {cs.industry}
                  </div>
                  <p className="mt-3 text-[16px] leading-relaxed text-graphite">
                    {cs.oneLineChallenge}
                  </p>

                  <div className="mt-7 grid grid-cols-3 gap-3 border-t border-line-soft pt-6">
                    {cs.metrics.slice(0, 3).map((m) => (
                      <div key={m.label}>
                        <div className="text-[18px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                          {m.value}
                        </div>
                        <div className="mt-1 text-[11px] leading-tight text-mute">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto inline-flex items-center pt-7 text-[14px] font-medium text-graphite transition-colors group-hover:text-ink">
                    Read activation
                    <span className="ml-0.5 transition-transform duration-200 group-hover:translate-x-1">
                      ›
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

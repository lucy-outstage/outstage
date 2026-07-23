import Link from "next/link";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import CaseStudyCard from "./CaseStudyCard";
import Reveal from "./Reveal";
import { caseStudies, CATEGORIES } from "@/content/case-studies";

export default function FeaturedCaseStudies() {
  return (
    <section className="border-t border-line bg-paper py-28 md:py-40">
      <Container size="wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title="Case studies grouped by GTM motion."
              description="Each engagement is shaped by the same underlying system — adapted to infrastructure, ecosystems, events, or team-led visibility."
            />
          </Reveal>
          <Reveal delay={80}>
            <Link
              href="/portfolio"
              className="group inline-flex items-center text-[14px] font-medium text-graphite transition-colors hover:text-ink"
            >
              View full portfolio
              <span className="ml-0.5 transition-transform duration-200 group-hover:translate-x-1">
                ›
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 md:mt-20">
          {CATEGORIES.map((category) => {
            const items = caseStudies.filter((c) => c.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <Reveal>
                  <div className="mb-8 flex items-baseline justify-between border-b border-line pb-4">
                    <h3 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-ink">
                      {category}
                    </h3>
                    <div className="text-[12px] tabular-nums text-mute">
                      {String(items.length).padStart(2, "0")} engagements
                    </div>
                  </div>
                </Reveal>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((cs, i) => (
                    <Reveal key={cs.slug} delay={(i % 3) * 80}>
                      <CaseStudyCard caseStudy={cs} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

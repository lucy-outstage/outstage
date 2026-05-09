import Link from "next/link";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import CaseStudyCard from "./CaseStudyCard";
import { caseStudies, CATEGORIES } from "@/content/case-studies";

export default function FeaturedCaseStudies() {
  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="Case studies grouped by GTM motion."
            description="Each engagement is shaped by the same underlying system — adapted to infrastructure, ecosystems, events, or team-led visibility."
          />
          <Link
            href="/portfolio"
            className="text-[14px] font-medium text-graphite transition-colors hover:text-ink"
          >
            View full portfolio →
          </Link>
        </div>

        <div className="mt-16 space-y-16">
          {CATEGORIES.map((category) => {
            const items = caseStudies.filter((c) => c.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <div className="mb-6 flex items-baseline justify-between border-b border-line pb-4">
                  <h3 className="text-[14px] font-medium uppercase tracking-[0.12em] text-ink">
                    {category}
                  </h3>
                  <div className="text-[12px] tabular-nums text-mute">
                    {String(items.length).padStart(2, "0")} engagements
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((cs) => (
                    <CaseStudyCard key={cs.slug} caseStudy={cs} />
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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import MetricCard from "@/components/MetricCard";
import CaseStudyCard from "@/components/CaseStudyCard";
import Tag from "@/components/Tag";
import CTA from "@/components/CTA";
import {
  caseStudies,
  getCaseStudy,
  getRelatedCaseStudies,
} from "@/content/case-studies";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study not found" };

  return {
    title: `${cs.company} — ${cs.industry}`,
    description: cs.oneLineChallenge,
    openGraph: {
      title: `${cs.company} — Outstage case study`,
      description: cs.oneLineChallenge,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const related = getRelatedCaseStudies(slug, 3);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="gradient-soft pointer-events-none absolute inset-0" />
        <Container size="wide" className="relative">
          <div className="py-16 md:py-24">
            <div className="flex items-center gap-2 text-[13px] text-mute">
              <Link
                href="/portfolio"
                className="transition-colors hover:text-graphite"
              >
                Portfolio
              </Link>
              <span>/</span>
              <span>{cs.category}</span>
            </div>

            <div className="mt-8 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                  {cs.industry}
                </div>
                <h1 className="mt-4 text-balance text-[48px] font-semibold leading-[1.02] tracking-[-0.03em] text-ink md:text-[72px]">
                  {cs.company}
                </h1>
                <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-graphite md:text-[21px]">
                  {cs.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {cs.industries.map((i) => (
                    <Tag key={i} variant="outline">
                      {i}
                    </Tag>
                  ))}
                  {cs.acquiredBy && (
                    <Tag variant="muted">Acquired by {cs.acquiredBy}</Tag>
                  )}
                </div>
              </div>

              {/* Side panel */}
              <aside className="md:col-span-4">
                <div className="rounded-2xl border border-line bg-white p-6">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                    Company snapshot
                  </div>
                  <div className="mt-3 space-y-4 text-[14px]">
                    <SidePanelRow label="Industry" value={cs.industry} />
                    {cs.location && (
                      <SidePanelRow label="Location" value={cs.location} />
                    )}
                    {cs.founded && (
                      <SidePanelRow label="Founded" value={cs.founded} />
                    )}
                    {cs.teamSize && (
                      <SidePanelRow label="Team size" value={cs.teamSize} />
                    )}
                    {cs.marketPosition && (
                      <SidePanelRow
                        label="Market position"
                        value={cs.marketPosition}
                      />
                    )}
                    {cs.parentCompany && (
                      <SidePanelRow
                        label="Parent company"
                        value={cs.parentCompany}
                      />
                    )}
                    {cs.acquiredBy && (
                      <SidePanelRow
                        label="Acquired by"
                        value={cs.acquiredBy}
                      />
                    )}
                    {cs.affiliation && (
                      <SidePanelRow label="Affiliation" value={cs.affiliation} />
                    )}
                    <SidePanelRow
                      label="Engagement type"
                      value={cs.engagementType}
                    />
                    <SidePanelRow label="Category" value={cs.category} />
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </Container>
      </section>

      {/* Metrics */}
      {cs.metrics.length > 0 && (
        <section className="py-16 md:py-20">
          <Container size="wide">
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
              Key results
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {cs.metrics.map((m) => (
                <MetricCard key={m.label} value={m.value} label={m.label} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Body sections */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="space-y-16">
            {cs.context && (
              <BodySection eyebrow="Context" title="The picture going in.">
                {cs.context}
              </BodySection>
            )}
            {cs.audience && (
              <BodySection eyebrow="Audience" title="Who we needed to reach.">
                {cs.audience}
              </BodySection>
            )}
            {cs.challenge && (
              <BodySection eyebrow="Challenge" title="The brief.">
                {cs.challenge}
              </BodySection>
            )}
            {cs.methodology && cs.methodology.length > 0 && (
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                  Methodology
                </div>
                <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
                  How we worked.
                </h2>
                <ol className="mt-10 space-y-4">
                  {cs.methodology.map((step, i) => (
                    <li
                      key={i}
                      className="lift flex gap-5 rounded-[18px] border border-line bg-white p-6 hover:border-graphite/25"
                    >
                      <div className="text-[12px] font-semibold tabular-nums tracking-[0.14em] text-mute">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <p className="text-[15px] leading-relaxed text-graphite">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Focus areas */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="rounded-2xl border border-line bg-paper p-8 md:p-10">
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
              Focus areas
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {cs.focusAreas.map((f) => (
                <Tag key={f}>{f}</Tag>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-line py-20 md:py-24">
          <Container size="wide">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                  Related work
                </div>
                <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
                  More from the portfolio.
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="text-[14px] font-medium text-graphite transition-colors hover:text-ink"
              >
                View full portfolio →
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <CaseStudyCard key={rel.slug} caseStudy={rel} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA />
    </>
  );
}

function SidePanelRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="text-[12px] uppercase tracking-[0.1em] text-mute">
        {label}
      </div>
      <div className="col-span-2 text-[14px] leading-relaxed text-graphite">
        {value}
      </div>
    </div>
  );
}

function BodySection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-balance text-[26px] font-semibold leading-[1.16] tracking-[-0.02em] text-ink md:text-[32px]">
        {title}
      </h2>
      <p className="mt-5 text-[16px] leading-relaxed text-graphite md:text-[17px]">
        {children}
      </p>
    </div>
  );
}

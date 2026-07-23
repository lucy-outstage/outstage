import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";
import Tag from "./Tag";

type Props = {
  caseStudy: CaseStudy;
  variant?: "default" | "compact";
};

export default function CaseStudyCard({ caseStudy, variant = "default" }: Props) {
  const { slug, company, industry, oneLineChallenge, metrics, acquiredBy, industries } =
    caseStudy;

  return (
    <Link
      href={`/work/${slug}`}
      className="lift group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white p-7 hover:border-graphite/25 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04),0_24px_50px_-24px_rgba(0,0,0,0.2)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-mute">
            {industry}
          </div>
          <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-ink">
            {company}
          </h3>
        </div>
        {acquiredBy && (
          <Tag variant="muted" className="shrink-0">
            Acquired by {acquiredBy}
          </Tag>
        )}
      </div>

      <p className="mt-3 text-[15px] leading-relaxed text-slate">
        {oneLineChallenge}
      </p>

      {variant !== "compact" && metrics.length > 0 && (
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line-soft pt-6">
          {metrics.slice(0, 3).map((m) => (
            <div key={m.label}>
              <div className="text-[17px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                {m.value}
              </div>
              <div className="mt-1 text-[11px] leading-tight text-mute">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-6">
        <div className="flex flex-wrap gap-1.5">
          {industries.slice(0, 2).map((ind) => (
            <Tag key={ind} variant="outline">
              {ind}
            </Tag>
          ))}
        </div>
        <span className="inline-flex items-center text-[13px] font-medium text-graphite transition-colors group-hover:text-ink">
          Read
          <span className="ml-0.5 transition-transform duration-200 group-hover:translate-x-1">
            ›
          </span>
        </span>
      </div>
    </Link>
  );
}

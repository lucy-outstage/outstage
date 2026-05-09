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
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-graphite/30 hover:shadow-[0_1px_2px_rgba(10,10,10,0.04),0_12px_32px_rgba(10,10,10,0.06)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[12px] font-medium uppercase tracking-[0.12em] text-mute">
            {industry}
          </div>
          <h3 className="mt-2 text-[20px] font-medium tracking-tight text-ink md:text-[22px]">
            {company}
          </h3>
        </div>
        {acquiredBy && (
          <Tag variant="muted" className="shrink-0">
            Acquired by {acquiredBy}
          </Tag>
        )}
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-slate">
        {oneLineChallenge}
      </p>

      {variant !== "compact" && metrics.length > 0 && (
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line-soft pt-5">
          {metrics.slice(0, 3).map((m) => (
            <div key={m.label}>
              <div className="text-[15px] font-medium leading-tight tracking-tight text-ink">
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
        <span className="text-[13px] font-medium text-graphite transition-colors group-hover:text-ink">
          Read case study
          <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

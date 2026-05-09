"use client";

import { useMemo, useState } from "react";
import {
  caseStudies,
  INDUSTRIES,
  WORK_TYPES,
  type Industry,
  type WorkType,
} from "@/content/case-studies";
import CaseStudyCard from "./CaseStudyCard";
import { cn } from "@/lib/utils";

type FilterChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center rounded-full border px-3 text-[13px] font-medium transition-all",
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-white text-graphite hover:border-graphite/40 hover:text-ink"
      )}
    >
      {label}
    </button>
  );
}

export default function PortfolioExplorer() {
  const [query, setQuery] = useState("");
  const [activeIndustries, setActiveIndustries] = useState<Industry[]>([]);
  const [activeWorkTypes, setActiveWorkTypes] = useState<WorkType[]>([]);

  function toggleIndustry(industry: Industry) {
    setActiveIndustries((prev) =>
      prev.includes(industry)
        ? prev.filter((i) => i !== industry)
        : [...prev, industry]
    );
  }

  function toggleWorkType(workType: WorkType) {
    setActiveWorkTypes((prev) =>
      prev.includes(workType)
        ? prev.filter((w) => w !== workType)
        : [...prev, workType]
    );
  }

  function clearAll() {
    setQuery("");
    setActiveIndustries([]);
    setActiveWorkTypes([]);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return caseStudies.filter((cs) => {
      // Industry filter (OR within the group)
      if (activeIndustries.length > 0) {
        const match = cs.industries.some((i) => activeIndustries.includes(i));
        if (!match) return false;
      }

      // Work-type filter (OR within the group)
      if (activeWorkTypes.length > 0) {
        const match = cs.workTypes.some((w) => activeWorkTypes.includes(w));
        if (!match) return false;
      }

      // Free-text search across name, industry, focus areas, description
      if (q.length > 0) {
        const haystack = [
          cs.company,
          cs.industry,
          cs.description,
          cs.oneLineChallenge,
          ...cs.focusAreas,
          ...cs.industries,
          ...cs.workTypes,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [query, activeIndustries, activeWorkTypes]);

  const hasFilters =
    query.length > 0 ||
    activeIndustries.length > 0 ||
    activeWorkTypes.length > 0;

  return (
    <div>
      <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <label
              htmlFor="portfolio-search"
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute"
            >
              Search
            </label>
            <div className="relative mt-3">
              <input
                id="portfolio-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Visa, stablecoins, outbound, telecom"
                className="h-11 w-full rounded-full border border-line bg-paper px-4 text-[14px] text-ink outline-none transition-colors placeholder:text-mute focus:border-graphite/40 focus:bg-white"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-6">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                  Industry
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INDUSTRIES.map((industry) => (
                    <FilterChip
                      key={industry}
                      label={industry}
                      active={activeIndustries.includes(industry)}
                      onClick={() => toggleIndustry(industry)}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                  Work type
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {WORK_TYPES.map((workType) => (
                    <FilterChip
                      key={workType}
                      label={workType}
                      active={activeWorkTypes.includes(workType)}
                      onClick={() => toggleWorkType(workType)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-line-soft pt-5">
          <div className="text-[13px] tabular-nums text-slate">
            <span className="font-medium text-ink">{filtered.length}</span>{" "}
            of {caseStudies.length} engagements
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="text-[13px] font-medium text-graphite transition-colors hover:text-ink"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-10">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-paper p-12 text-center">
            <div className="text-[15px] font-medium text-ink">
              No matches yet.
            </div>
            <p className="mt-2 text-[14px] text-slate">
              Try removing a filter or broadening your search.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cs) => (
              <CaseStudyCard key={cs.slug} caseStudy={cs} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import Container from "./Container";
import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="gradient-soft pointer-events-none absolute inset-0" />

      <Container size="wide" className="relative">
        <div className="mx-auto max-w-4xl py-24 text-center md:py-32 lg:py-40">
          <Reveal
            as="div"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[12px] font-medium text-graphite backdrop-blur"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink" />
            GTM systems · ecosystem positioning · executive visibility
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-8 text-balance text-[44px] font-semibold leading-[1.03] tracking-[-0.035em] text-ink sm:text-[64px] md:text-[80px] lg:text-[92px]">
              {site.tagline}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-7 max-w-2xl text-balance text-[19px] leading-relaxed text-slate md:text-[22px]">
              {site.description}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-11 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <Link
                href="/portfolio"
                className="inline-flex h-12 items-center rounded-full bg-ink px-7 text-[15px] font-medium text-white transition-all duration-200 hover:bg-ink-soft active:scale-[0.98]"
              >
                View portfolio
              </Link>
              <a
                href={site.bookCallUrl}
                className="group inline-flex items-center text-[15px] font-medium text-ink"
              >
                Book intro call
                <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">
                  ›
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="pb-24 md:pb-32">
          <div className="mx-auto max-w-4xl">
            <HeroPanel />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/**
 * Editorial hero panel — the abstract "product shot": the Outstage method,
 * rendered as a live-feeling systems card. No images required; pure CSS.
 */
function HeroPanel() {
  const steps = [
    "Diagnose",
    "Position",
    "Activate",
    "Amplify",
    "Operationalise",
  ];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-line bg-white/80 p-7 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_24px_60px_-20px_rgba(0,0,0,0.18)] backdrop-blur-sm md:p-10">
      <div className="flex items-center justify-between">
        <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-mute">
          The Outstage method
        </div>
        <div className="flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
        </div>
      </div>

      <div className="mt-7 space-y-2.5">
        {steps.map((step, i) => (
          <div
            key={step}
            className="flex items-center justify-between rounded-2xl border border-line-soft bg-paper/70 px-4 py-3.5"
          >
            <div className="flex items-center gap-4">
              <span className="text-[12px] tabular-nums text-mute">
                0{i + 1}
              </span>
              <span className="text-[15px] font-medium text-ink">{step}</span>
            </div>
            <span
              className="h-1.5 rounded-full bg-gradient-to-r from-ink/80 to-ink/15"
              style={{ width: `${20 + i * 14}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line-soft pt-7">
        <Stat value="300+" label="Sellers activated" />
        <Stat value="$3M" label="Ecosystem GTM" />
        <Stat value="60" label="Banking partners" />
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-[24px] font-semibold tracking-[-0.02em] text-ink md:text-[28px]">
        {value}
      </div>
      <div className="mt-1 text-[12px] leading-tight text-mute">{label}</div>
    </div>
  );
}

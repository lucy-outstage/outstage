import Link from "next/link";
import Container from "./Container";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="gradient-soft pointer-events-none absolute inset-0" />

      <Container size="wide" className="relative">
        <div className="grid gap-12 py-20 md:grid-cols-12 md:py-28 lg:py-32">
          <div className="md:col-span-8 lg:col-span-7">
            <div className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-[12px] text-graphite">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              GTM systems · ecosystem positioning · executive visibility
            </div>

            <h1 className="rise rise-delay-1 mt-6 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-ink md:text-[56px] lg:text-[64px]">
              {site.tagline}
            </h1>

            <p className="rise rise-delay-2 mt-6 max-w-2xl text-[17px] leading-relaxed text-slate md:text-[18px]">
              {site.description}
            </p>

            <div className="rise rise-delay-3 mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/portfolio"
                className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
              >
                View portfolio
                <span className="ml-1.5">→</span>
              </Link>
              <a
                href={site.bookCallUrl}
                className="inline-flex h-11 items-center rounded-full border border-line bg-white px-5 text-[14px] font-medium text-ink transition-colors hover:bg-cream"
              >
                Book intro call
              </a>
            </div>
          </div>

          <div className="hidden md:col-span-4 md:block lg:col-span-5">
            <div className="rise rise-delay-2 relative ml-auto h-full max-h-[420px]">
              <HeroPanel />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Editorial hero panel — abstract methodology card.
 * No images required; pure CSS/SVG.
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
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(10,10,10,0.04),0_8px_24px_rgba(10,10,10,0.04)]">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
          The Outstage method
        </div>
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {steps.map((step, i) => (
          <div
            key={step}
            className="flex items-center justify-between rounded-lg border border-line-soft bg-paper/60 px-3 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="text-[11px] tabular-nums text-mute">
                0{i + 1}
              </span>
              <span className="text-[13px] font-medium text-ink">
                {step}
              </span>
            </div>
            <span
              className="h-1 w-12 rounded-full bg-gradient-to-r from-accent/70 to-accent/20"
              style={{ width: `${20 + i * 14}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line-soft pt-5">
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
      <div className="text-[18px] font-medium tracking-tight text-ink">
        {value}
      </div>
      <div className="mt-1 text-[11px] leading-tight text-mute">{label}</div>
    </div>
  );
}

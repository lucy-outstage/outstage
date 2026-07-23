import type { Metadata } from "next";
import Container from "@/components/Container";
import PortfolioExplorer from "@/components/PortfolioExplorer";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected GTM engagements across infrastructure, payments, telecom, AI, digital assets, travel tech, workforce SaaS, and event-led GTM.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="gradient-soft pointer-events-none absolute inset-0" />
        <Container size="wide" className="relative">
          <div className="py-24 md:py-32">
            <Reveal className="max-w-3xl">
              <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                Portfolio
              </div>
              <h1 className="mt-4 text-balance text-[48px] font-semibold leading-[1.03] tracking-[-0.03em] text-ink md:text-[72px]">
                Selected GTM engagements.
              </h1>
              <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-slate md:text-[21px]">
                Filter by industry, by work type, or search across the
                portfolio. Each engagement is a different shape of the same
                underlying GTM operating model.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container size="wide">
          <PortfolioExplorer />
        </Container>
      </section>

      <CTA />
    </>
  );
}

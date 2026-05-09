import type { Metadata } from "next";
import Container from "@/components/Container";
import PortfolioExplorer from "@/components/PortfolioExplorer";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected GTM engagements across infrastructure, payments, telecom, AI, digital assets, travel tech, workforce SaaS, and event-led GTM.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container size="wide">
          <div className="grid gap-10 py-20 md:grid-cols-12 md:py-24">
            <div className="md:col-span-8">
              <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                Portfolio
              </div>
              <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-ink md:text-[56px]">
                Selected GTM engagements.
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate md:text-[18px]">
                Filter by industry, by work type, or search across the
                portfolio. Each engagement is a different shape of the same
                underlying GTM operating model.
              </p>
            </div>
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

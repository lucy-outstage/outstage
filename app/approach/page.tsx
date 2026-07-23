import type { Metadata } from "next";
import Container from "@/components/Container";
import Methodology from "@/components/Methodology";
import WhatWeDo from "@/components/WhatWeDo";
import Industries from "@/components/Industries";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How Outstage thinks about GTM systems for complex B2B technology companies.",
};

export default function ApproachPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="gradient-soft pointer-events-none absolute inset-0" />
        <Container size="wide" className="relative">
          <div className="py-24 md:py-32">
            <Reveal className="max-w-4xl">
              <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                Approach
              </div>
              <h1 className="mt-4 text-balance text-[44px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink md:text-[68px]">
                Make complex companies commercially understandable.
              </h1>
              <p className="mt-6 max-w-3xl text-[19px] leading-relaxed text-slate md:text-[21px]">
                Outstage operates at the intersection of GTM strategy,
                ecosystem positioning, employee advocacy, executive visibility,
                enterprise outbound, event-led GTM, and AI-assisted sales
                systems. We work with companies where the product is technically
                deep, the buying cycle is long, and trust matters.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <WhatWeDo />
      <Methodology />
      <Industries />
      <CTA />
    </>
  );
}

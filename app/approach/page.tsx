import type { Metadata } from "next";
import Container from "@/components/Container";
import Methodology from "@/components/Methodology";
import WhatWeDo from "@/components/WhatWeDo";
import Industries from "@/components/Industries";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How Outstage thinks about GTM systems for complex B2B technology companies.",
};

export default function ApproachPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container size="wide">
          <div className="grid gap-10 py-20 md:grid-cols-12 md:py-24">
            <div className="md:col-span-9">
              <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                Approach
              </div>
              <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-ink md:text-[56px]">
                Make complex companies commercially understandable.
              </h1>
              <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-slate md:text-[18px]">
                Outstage operates at the intersection of GTM strategy,
                ecosystem positioning, employee advocacy, executive visibility,
                enterprise outbound, event-led GTM, and AI-assisted sales
                systems. We work with companies where the product is technically
                deep, the buying cycle is long, and trust matters.
              </p>
            </div>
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

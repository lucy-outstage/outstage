import type { Metadata } from "next";
import Container from "@/components/Container";
import LogoStrip from "@/components/LogoStrip";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Outstage is a modern GTM systems consultancy for complex B2B technology companies.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container size="wide">
          <div className="grid gap-10 py-20 md:grid-cols-12 md:py-24">
            <div className="md:col-span-9">
              <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                About
              </div>
              <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-ink md:text-[56px]">
                Part consultancy. Part GTM lab. Part editorial research firm.
              </h1>
              <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-slate md:text-[18px]">
                Outstage is a modern GTM systems consultancy for B2B technology
                companies operating inside fintech, telecom, SaaS, AI, travel
                infrastructure, workforce software, digital assets, and
                enterprise ecosystems.
              </p>
              <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-slate md:text-[17px]">
                We work where the product is technically complex, the buying
                cycle is long, trust matters, partnerships matter, ecosystems
                matter, and the category still needs education. Our job is to
                turn all of that into a single, repeatable commercial motion.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <LogoStrip />

      <section className="py-24 md:py-32">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                What we believe
              </div>
              <h2 className="mt-3 text-[28px] font-medium leading-[1.2] tracking-[-0.01em] text-ink md:text-[36px]">
                GTM is a system, not a campaign.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-graphite">
                Most GTM problems aren't about effort — they're about systems.
                Positioning, outbound, employee advocacy, events, and executive
                visibility are not separate disciplines. They are inputs to one
                operating model.
              </p>
            </div>
            <div>
              <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                How we work
              </div>
              <h2 className="mt-3 text-[28px] font-medium leading-[1.2] tracking-[-0.01em] text-ink md:text-[36px]">
                Operator-led, not agency-led.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-graphite">
                We embed with founders, GTM teams, and sellers. The output is
                playbooks the team can run after we leave — not deliverables
                that gather dust.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}

import type { Metadata } from "next";
import Container from "@/components/Container";
import LogoStrip from "@/components/LogoStrip";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Outstage is a modern GTM systems consultancy for complex B2B technology companies.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="gradient-soft pointer-events-none absolute inset-0" />
        <Container size="wide" className="relative">
          <div className="py-24 md:py-32">
            <Reveal className="max-w-4xl">
              <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                About
              </div>
              <h1 className="mt-4 text-balance text-[44px] font-semibold leading-[1.04] tracking-[-0.03em] text-ink md:text-[68px]">
                Part consultancy. Part GTM lab. Part editorial research firm.
              </h1>
              <p className="mt-6 max-w-3xl text-[19px] leading-relaxed text-slate md:text-[21px]">
                Outstage is a modern GTM systems consultancy for B2B technology
                companies operating inside fintech, telecom, SaaS, AI, travel
                infrastructure, workforce software, digital assets, and
                enterprise ecosystems.
              </p>
              <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-slate">
                We work where the product is technically complex, the buying
                cycle is long, trust matters, partnerships matter, ecosystems
                matter, and the category still needs education. Our job is to
                turn all of that into a single, repeatable commercial motion.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <LogoStrip />

      <section className="py-28 md:py-40">
        <Container>
          <div className="grid gap-14 md:grid-cols-2">
            <Reveal>
              <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                What we believe
              </div>
              <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
                GTM is a system, not a campaign.
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-graphite">
                Most GTM problems aren't about effort — they're about systems.
                Positioning, outbound, employee advocacy, events, and executive
                visibility are not separate disciplines. They are inputs to one
                operating model.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
                How we work
              </div>
              <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-ink md:text-[40px]">
                Operator-led, not agency-led.
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-graphite">
                We embed with founders, GTM teams, and sellers. The output is
                playbooks the team can run after we leave — not deliverables
                that gather dust.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}

import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { methodology } from "@/content/site";

export default function Methodology() {
  return (
    <section className="py-28 md:py-40">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Methodology"
            title="A repeatable system, not a project."
            description="Five connected stages. Run as a single engagement, or layered in sequence over time."
          />
        </Reveal>

        <div className="relative mt-20">
          {/* Connector line — desktop only */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-line md:block" />

          <div className="grid gap-10 md:grid-cols-5">
            {methodology.map((step, i) => (
              <Reveal key={step.step} delay={i * 90}>
                <div className="relative">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-line bg-white text-[15px] font-semibold tabular-nums text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_24px_-14px_rgba(0,0,0,0.25)]">
                    {step.step}
                  </div>
                  <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.01em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { problems } from "@/content/site";

export default function Problems() {
  return (
    <section className="relative overflow-hidden bg-carbon py-28 text-white md:py-40">
      <div aria-hidden className="gradient-glow-dark pointer-events-none absolute inset-0" />
      <Container size="wide" className="relative">
        <Reveal>
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="Problems we solve"
            title="The patterns we see across complex B2B companies."
            description="Most GTM problems aren't about effort. They're about systems — what's missing, what's misaligned, what doesn't compound."
          />
        </Reveal>

        <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 90}>
              <div className="group h-full rounded-[22px] border border-carbon-line bg-carbon-soft p-7 transition-colors duration-300 hover:border-white/25">
                <div className="flex items-start gap-4">
                  <div className="text-[12px] font-semibold tabular-nums tracking-[0.16em] text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.01em] text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-white/55">
                      {p.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

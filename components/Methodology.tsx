import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { methodology } from "@/content/site";

export default function Methodology() {
  return (
    <section className="border-y border-line bg-paper py-24 md:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="Methodology"
          title="A repeatable system, not a project."
          description="Five connected stages. Run as a single engagement, or layered in sequence over time."
        />

        <div className="relative mt-16">
          {/* Connector line — desktop only */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-line md:block" />

          <div className="grid gap-8 md:grid-cols-5">
            {methodology.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white text-[13px] font-medium tabular-nums text-ink">
                  {step.step}
                  {i < methodology.length - 1 && (
                    <span className="absolute -right-1 top-1/2 hidden h-px w-1 -translate-y-1/2 bg-line md:block" />
                  )}
                </div>
                <h3 className="mt-5 text-[16px] font-medium tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-slate">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

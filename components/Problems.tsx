import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { problems } from "@/content/site";

export default function Problems() {
  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="Problems we solve"
          title="The patterns we see across complex B2B companies."
          description="Most GTM problems aren't about effort. They're about systems — what's missing, what's misaligned, what doesn't compound."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-2">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className="bg-white p-7 transition-colors hover:bg-paper"
            >
              <div className="flex items-start gap-4">
                <div className="text-[11px] font-medium tabular-nums tracking-[0.14em] text-mute">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-[16px] font-medium leading-tight tracking-tight text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate">
                    {p.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

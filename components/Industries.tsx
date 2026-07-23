import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { industries } from "@/content/site";

export default function Industries() {
  return (
    <section className="border-y border-line bg-paper py-28 md:py-40">
      <Container size="wide">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Industries"
                title="Where complex products meet long buying cycles."
                description="We work with companies where trust, ecosystems, and category education matter as much as the product itself."
              />
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((industry, i) => (
                <Reveal key={industry} delay={i * 45}>
                  <div className="lift flex items-center rounded-2xl border border-line bg-white px-5 py-4 text-[15px] font-medium tracking-[-0.01em] text-ink hover:border-graphite/25">
                    <span className="mr-2.5 text-[12px] tabular-nums text-mute">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {industry}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

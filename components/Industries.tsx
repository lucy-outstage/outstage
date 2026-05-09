import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { industries } from "@/content/site";

export default function Industries() {
  return (
    <section className="border-y border-line bg-paper py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHeading
              eyebrow="Industries"
              title="Where complex products meet long buying cycles."
              description="We work with companies where trust, ecosystems, and category education matter as much as the product itself."
            />
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {industries.map((industry, i) => (
                <div
                  key={industry}
                  className="flex items-center bg-white px-5 py-4 text-[14px] font-medium tracking-tight text-ink"
                >
                  <span className="mr-2 text-[11px] tabular-nums text-mute">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

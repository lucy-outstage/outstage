import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { whatWeDo } from "@/content/site";

export default function WhatWeDo() {
  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <SectionHeading
          eyebrow="What Outstage does"
          title="Three systems, one GTM operating model."
          description="We work where complex products, ecosystems, and people meet — turning all three into a single, repeatable commercial motion."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {whatWeDo.map((item) => (
            <div key={item.number} className="bg-white p-8 md:p-10">
              <div className="text-[12px] font-medium tabular-nums tracking-[0.14em] text-accent">
                {item.number}
              </div>
              <h3 className="mt-4 text-[20px] font-medium leading-tight tracking-tight text-ink md:text-[22px]">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-slate">
                {item.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[13px] text-graphite"
                  >
                    <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line-soft pt-5">
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                  Best for
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-slate">
                  {item.bestFor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

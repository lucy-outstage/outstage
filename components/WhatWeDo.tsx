import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { whatWeDo } from "@/content/site";

export default function WhatWeDo() {
  return (
    <section className="py-28 md:py-40">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What Outstage does"
            title="Three systems, one GTM operating model."
            description="We work where complex products, ecosystems, and people meet — turning all three into a single, repeatable commercial motion."
          />
        </Reveal>

        <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-3">
          {whatWeDo.map((item, i) => (
            <Reveal key={item.number} delay={i * 90}>
              <div className="lift flex h-full flex-col rounded-[24px] border border-line bg-white p-8 hover:border-graphite/25 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04),0_24px_50px_-24px_rgba(0,0,0,0.18)] md:p-10">
                <div className="text-[13px] font-semibold tabular-nums tracking-[0.16em] text-mute">
                  {item.number}
                </div>
                <h3 className="mt-5 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate">
                  {item.description}
                </p>

                <ul className="mt-7 space-y-3">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[14px] text-graphite"
                    >
                      <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-ink" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-line-soft pt-6">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">
                    Best for
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate">
                    {item.bestFor}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

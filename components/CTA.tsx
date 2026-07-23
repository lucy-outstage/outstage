import Container from "./Container";
import Reveal from "./Reveal";
import { site } from "@/content/site";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-carbon py-28 text-white md:py-40">
      <div aria-hidden className="gradient-glow-dark pointer-events-none absolute inset-0" />
      <Container size="wide" className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/50">
            Building something complex?
          </div>
          <h2 className="mt-5 text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] text-white md:text-[60px]">
            Let&apos;s make it visible, trusted, and easier to buy.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-[18px] leading-relaxed text-white/60 md:text-[20px]">
            We work with a small number of companies at any time. If you&apos;re
            navigating ecosystem expansion, executive visibility, or event-led
            GTM, the best place to start is a conversation.
          </p>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a
              href={site.bookCallUrl}
              className="inline-flex h-12 items-center rounded-full bg-white px-7 text-[15px] font-medium text-ink transition-all duration-200 hover:bg-white/90 active:scale-[0.98]"
            >
              Book intro call
            </a>
            <a
              href={`mailto:${site.contactEmail}`}
              className="group inline-flex items-center text-[15px] font-medium text-white"
            >
              {site.contactEmail}
              <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">
                ›
              </span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

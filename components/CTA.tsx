import Container from "./Container";
import { site } from "@/content/site";

export default function CTA() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-paper py-24 md:py-32">
      <div className="gradient-soft absolute inset-0" />
      <Container size="wide" className="relative">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
              Building something complex?
            </div>
            <h2 className="mt-4 text-[36px] font-medium leading-[1.1] tracking-[-0.015em] text-ink md:text-[48px]">
              Let's make it visible, trusted, and easier to buy.
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-slate md:text-[17px]">
              We work with a small number of companies at any time. If you're
              navigating ecosystem expansion, executive visibility, or
              event-led GTM, the best place to start is a conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <a
              href={site.bookCallUrl}
              className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
            >
              Book intro call
              <span className="ml-1.5">→</span>
            </a>
            <a
              href={`mailto:${site.contactEmail}`}
              className="inline-flex h-11 items-center rounded-full border border-line bg-white px-5 text-[14px] font-medium text-ink transition-colors hover:bg-cream"
            >
              {site.contactEmail}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <section className="py-32 md:py-40">
      <Container size="narrow">
        <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">
          404
        </div>
        <h1 className="mt-4 text-balance text-[48px] font-semibold leading-[1.03] tracking-[-0.03em] text-ink md:text-[64px]">
          Page not found.
        </h1>
        <p className="mt-6 text-[18px] leading-relaxed text-slate">
          The page you're looking for doesn't exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-ink-soft"
          >
            Back to home
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex h-11 items-center rounded-full border border-line bg-white px-5 text-[14px] font-medium text-ink transition-colors hover:bg-cream"
          >
            View portfolio
          </Link>
        </div>
      </Container>
    </section>
  );
}

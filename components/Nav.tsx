import Link from "next/link";
import Container from "./Container";
import { nav, site } from "@/content/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/80 backdrop-blur-md">
      <Container size="wide">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-[15px] font-semibold tracking-tight text-ink"
          >
            {site.brand}
            <span className="ml-1 inline-block h-1.5 w-1.5 -translate-y-2 rounded-full bg-accent align-middle" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[14px] text-graphite transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/portfolio"
              className="hidden text-[14px] text-graphite transition-colors hover:text-ink md:inline-block"
            >
              View portfolio →
            </Link>
            <a
              href={site.bookCallUrl}
              className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-white transition-colors hover:bg-ink-soft"
            >
              Book intro call
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}

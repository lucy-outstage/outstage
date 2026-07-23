import Link from "next/link";
import Container from "./Container";
import { nav, site } from "@/content/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-white/70 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/60">
      <Container size="wide">
        <div className="flex h-12 items-center justify-between">
          <Link
            href="/"
            className="text-[17px] font-semibold tracking-[-0.02em] text-ink"
          >
            {site.brand}
            <span className="ml-0.5 inline-block h-1 w-1 -translate-y-2 rounded-full bg-ink align-middle" />
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] text-graphite transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/portfolio"
              className="group hidden text-[13px] text-graphite transition-colors hover:text-ink md:inline-flex md:items-center"
            >
              View portfolio
              <span className="ml-0.5 transition-transform duration-200 group-hover:translate-x-0.5">
                ›
              </span>
            </Link>
            <a
              href={site.bookCallUrl}
              className="inline-flex h-8 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-white transition-all duration-200 hover:bg-ink-soft active:scale-[0.97]"
            >
              Book intro call
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}

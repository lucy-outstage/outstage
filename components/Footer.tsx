import Link from "next/link";
import Container from "./Container";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line bg-paper">
      <Container size="wide">
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-[15px] font-semibold tracking-tight text-ink">
              {site.brand}
            </div>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-slate">
              GTM systems for infrastructure, ecosystem, and relationship-led
              B2B companies.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
              Work
            </div>
            <ul className="mt-4 space-y-3 text-[14px] text-graphite">
              <li>
                <Link href="/portfolio" className="hover:text-ink">
                  All case studies
                </Link>
              </li>
              <li>
                <Link href="/work/conferma" className="hover:text-ink">
                  Conferma
                </Link>
              </li>
              <li>
                <Link href="/work/web-summit" className="hover:text-ink">
                  Event-led GTM
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
              Company
            </div>
            <ul className="mt-4 space-y-3 text-[14px] text-graphite">
              <li>
                <Link href="/approach" className="hover:text-ink">
                  Approach
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
              Contact
            </div>
            <ul className="mt-4 space-y-3 text-[14px] text-graphite">
              <li>
                <a
                  href={site.bookCallUrl}
                  className="hover:text-ink"
                >
                  Book intro call
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="hover:text-ink"
                >
                  {site.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-8 text-[13px] text-mute md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} {site.brand}. All rights reserved.</div>
          <div>GTM systems for complex B2B companies.</div>
        </div>
      </Container>
    </footer>
  );
}

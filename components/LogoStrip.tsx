import Container from "./Container";
import Reveal from "./Reveal";
import { logos } from "@/content/site";

/**
 * Proof strip. Company names as muted wordmarks on Apple's light-gray wash —
 * clean, neutral, no image files required.
 */
export default function LogoStrip() {
  return (
    <section className="border-b border-line bg-paper py-16 md:py-20">
      <Container size="wide">
        <Reveal>
          <div className="text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-mute">
            Selected partners &amp; ecosystems
          </div>
          <div className="mx-auto mt-9 flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {logos.map((logo) => (
              <span
                key={logo}
                className="text-[19px] font-semibold tracking-[-0.02em] text-mute transition-colors duration-300 hover:text-ink"
              >
                {logo}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

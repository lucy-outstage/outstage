import Container from "./Container";
import { logos } from "@/content/site";

/**
 * Proof strip. Renders company names as muted wordmarks — clean, neutral,
 * no image files required.
 */
export default function LogoStrip() {
  return (
    <section className="border-y border-line bg-white py-10">
      <Container size="wide">
        <div className="text-center text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
          Selected partners & ecosystems
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-[15px] font-medium tracking-tight text-mute transition-colors hover:text-graphite"
            >
              {logo}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { HeroCopy } from "./hero-copy";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <HeroCopy />

      <HeroVisual />
      <div className="hero-index" aria-hidden="true">
        TH / 01
      </div>
    </section>
  );
}

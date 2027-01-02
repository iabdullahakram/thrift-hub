import { HeroCopy } from "./hero-copy";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  return (
    <section className="hero-section" id="discover" aria-labelledby="hero-title">
      <HeroCopy />
      <HeroVisual />
    </section>
  );
}

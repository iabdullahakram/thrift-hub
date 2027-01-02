import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/button-link";

export function HeroCopy() {
  return (
    <div className="hero-copy">
      <p className="eyebrow"><span className="eyebrow-line" /> THE MARKETPLACE FOR WHAT&apos;S NEXT</p>
      <h1 id="hero-title">Good things<br className="hero-break" /> <em>go around.</em></h1>
      <p className="hero-intro">Find something new. Discover something with a story. Give your good things a second life — all in one place.</p>
      <div className="hero-actions">
        <ButtonLink href="#marketplace">Explore the market <ArrowUpRight data-motion="directional" size={19} aria-hidden="true" /></ButtonLink>
        <ButtonLink href="#sell" variant="highlight">Start selling <ArrowRight data-motion="directional" size={18} aria-hidden="true" /></ButtonLink>
      </div>
      <p className="hero-note"><span className="hero-note-mark" /> New &amp; pre-loved · Marketplace prototype</p>
    </div>
  );
}

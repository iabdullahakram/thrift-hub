import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Localized } from "@/features/locale/localized";
import { ButtonLink } from "@/components/ui/button-link";

export function HeroCopy() {
  return (
    <div className="hero-copy">
      <p className="eyebrow"><span className="eyebrow-line" /> <Localized en="THE MARKETPLACE FOR WHAT’S NEXT" ur="آنے والے کل کی مارکیٹ"/></p>
      <h1 id="hero-title"><Localized en="Good things" ur="اچھی چیزیں"/><br className="hero-break" /> <em><Localized en="go around." ur="گردش کرتی ہیں۔"/></em></h1>
      <p className="hero-intro"><Localized en="Find something new. Discover something with a story. Give your good things a second life — all in one place." ur="نئی چیزیں تلاش کریں، کہانی رکھنے والی اشیاء دریافت کریں اور اچھی چیزوں کو نئی زندگی دیں۔"/></p>
      <div className="hero-actions">
        <ButtonLink href="#marketplace"><Localized en="Explore the market" ur="مارکیٹ دیکھیں"/> <ArrowUpRight data-motion="directional" size={19} aria-hidden="true" /></ButtonLink>
        <ButtonLink href="/seller" variant="highlight"><Localized en="Start selling"/> <ArrowRight data-motion="directional" size={18} aria-hidden="true" /></ButtonLink>
      </div>
      <p className="hero-note"><span className="hero-note-mark" /> <Localized en="New & pre-loved \u00b7 Marketplace prototype" ur="نئی اور استعمال شدہ اشیا · مارکیٹ کا نمونہ"/></p>
    </div>
  );
}

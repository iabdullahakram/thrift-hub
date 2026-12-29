import "../styles/index.css";
import { HeroSection } from "./hero-section";
import { DropsSection } from "./drops-section";
import { TrustSection } from "./trust-section";
import { ExperienceSection } from "./experience-section";
import { SellerCta } from "./seller-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export function HomeContent() {
  return (
    <div className="story-shell">
      <HeroSection />
      <DropsSection />
      <TrustSection />
      <ExperienceSection />
      <SellerCta />
      <SiteFooter />
    </div>
  );
}

import "../styles/index.css";
import { HeroSection } from "./hero-section";
import { MarketplaceSection } from "./marketplace-section";
import { TrustSection } from "./trust-section";
import { ExperienceSection } from "./experience-section";
import { SellerCta } from "./seller-cta";
import { GuideSection } from "./guide-section";
import { HomeTour } from "./home-tour";

export function HomeContent() {
  return (
    <>
      <div className="story-shell">
        <HeroSection />
        <MarketplaceSection />
        <ExperienceSection />
        <GuideSection />
        <TrustSection />
        <SellerCta />
      </div>
      <HomeTour />
    </>
  );
}

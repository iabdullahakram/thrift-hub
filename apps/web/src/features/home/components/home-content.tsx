import "../styles/index.css";
import { Suspense } from "react";
import { LiveListings } from "@/features/seller/components/live-listings";
import { HeroSection } from "./hero-section";
import { MarketplaceSection } from "./marketplace-section";
import { TrustSection } from "./trust-section";
import { ExperienceSection } from "./experience-section";
import { SellerCta } from "./seller-cta";
import { GuideSection } from "./guide-section";

export function HomeContent() {
  return (
    <>
      <div className="story-shell">
        <HeroSection />
        <Suspense fallback={null}><LiveListings home/></Suspense>
        <MarketplaceSection />
        <ExperienceSection />
        <GuideSection />
        <TrustSection />
        <SellerCta />
      </div>
    </>
  );
}

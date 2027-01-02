import { Localized } from "@/features/locale/localized";
import Image from "next/image";
import { ArrowUpRight, Scan } from "@phosphor-icons/react/dist/ssr";

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <a className="hero-photo hero-photo-large" href="#product-lab" aria-label="Explore the product preview lab">
        <Image src="/marketplace/boucle-chair.jpg" alt="Cream bouclé armchair in a warm studio setting" fill sizes="(max-width: 640px) 60vw, (max-width: 1000px) 32vw, 440px" preload className="editorial-image" />
        <span className="hero-photo-label"><Scan size={19} aria-hidden="true" /> <Localized en="A closer look" ur="قریب سے دیکھیں"/> <ArrowUpRight size={18} aria-hidden="true" /></span>
      </a>
      <div className="hero-side">
        <a className="hero-photo hero-photo-small" href="#marketplace" aria-label="Browse the new and pre-loved collections">
          <Image src="/marketplace/leather-jacket.jpg" alt="Warm brown vintage leather jacket" fill sizes="(max-width: 640px) 34vw, 230px" className="editorial-image" />
          <span className="hero-photo-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
        </a>
        <a className="hero-editorial-link" href="#drops">
          <span><Localized en="THE GOOD FIND EDIT" ur="منتخب اشیا"/></span>
          <strong><Localized en="More to" ur="مزید"/><br /> <Localized en="discover." ur="دریافت کریں۔"/></strong>
          <span className="hero-editorial-arrow"><ArrowUpRight size={24} aria-hidden="true" /></span>
        </a>
      </div>
      <span className="hero-image-caption"><Localized en="Illustrative product photography \u00b7 Thrift Hub design concept" ur="نمونہ تصاویر · تھرفٹ ہب کا تصور"/></span>
    </div>
  );
}

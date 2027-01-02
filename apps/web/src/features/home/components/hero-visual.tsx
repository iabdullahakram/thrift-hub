import Image from "next/image";
import { ArrowUpRight, Scan } from "@phosphor-icons/react/dist/ssr";

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <a className="hero-photo hero-photo-large" href="#product-lab" aria-label="Explore the product preview lab">
        <Image src="/marketplace/boucle-chair.jpg" alt="Cream bouclé armchair in a warm studio setting" fill sizes="(max-width: 640px) 60vw, (max-width: 1000px) 32vw, 440px" preload className="editorial-image" />
        <span className="hero-photo-label"><Scan size={19} aria-hidden="true" /> A closer look <ArrowUpRight size={18} aria-hidden="true" /></span>
      </a>
      <div className="hero-side">
        <a className="hero-photo hero-photo-small" href="#marketplace" aria-label="Browse the new and pre-loved collections">
          <Image src="/marketplace/leather-jacket.jpg" alt="Warm brown vintage leather jacket" fill sizes="(max-width: 640px) 34vw, 230px" className="editorial-image" />
          <span className="hero-photo-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
        </a>
        <a className="hero-editorial-link" href="#drops">
          <span>THE GOOD FIND EDIT</span>
          <strong>More to<br /> discover.</strong>
          <span className="hero-editorial-arrow"><ArrowUpRight size={24} aria-hidden="true" /></span>
        </a>
      </div>
      <span className="hero-image-caption">Illustrative product photography · Thrift Hub design concept</span>
    </div>
  );
}

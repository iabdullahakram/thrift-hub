import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/button-link";

export function SellerCta() {
  return (
    <section className="seller-cta" id="sell" aria-labelledby="seller-title">
      <div className="seller-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> FOR SELLERS</p>
        <h2 id="seller-title">Your next good thing<br /> starts here.</h2>
        <p>Make room for something new. Prepare your listing with helpful photos, a clear description and a fair price.</p>
        <ButtonLink href="#guide-sell" variant="dark">Read the selling guide <ArrowUpRight data-motion="directional" size={18} aria-hidden="true" /></ButtonLink>
        <span className="seller-note">Seller accounts and publishing are planned features.</span>
      </div>
      <div className="seller-image"><Image src="/marketplace/shoulder-bag.jpg" alt="Warm leather shoulder bag on a peach background" fill sizes="(max-width: 640px) 90vw, 450px" className="editorial-image" /></div>
    </section>
  );
}

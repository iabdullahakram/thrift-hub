import { Localized } from "@/features/locale/localized";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/button-link";

export function SellerCta() {
  return (
    <section className="seller-cta" id="sell" aria-labelledby="seller-title">
      <div className="seller-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> <Localized en="FOR SELLERS" ur="فروخت کنندگان کے لیے"/></p>
        <h2 id="seller-title"><Localized en="Your next good thing" ur="آپ کی اگلی اچھی چیز"/><br /> <Localized en="starts here." ur="یہیں سے شروع ہوتی ہے۔"/></h2>
        <p><Localized en="Make room for something new. Prepare your listing with helpful photos, a clear description and a fair price." ur="نئی چیز کے لیے جگہ بنائیں۔ اصل تصاویر، واضح تفصیل اور مناسب قیمت درج کریں۔"/></p>
        <ButtonLink href="/seller" variant="dark"><Localized en="Start selling" ur="فروخت شروع کریں"/> <ArrowUpRight data-motion="directional" size={18} aria-hidden="true" /></ButtonLink>
        <span className="seller-note"><Localized en="Create a draft and publish when ready." ur="اپنا مسودہ بنائیں؛ تیار ہونے پر شائع کریں۔"/></span>
      </div>
      <div className="seller-image"><Image src="/marketplace/shoulder-bag.jpg" alt="Warm leather shoulder bag on a peach background" fill sizes="(max-width: 640px) 90vw, 450px" className="editorial-image" /></div>
    </section>
  );
}

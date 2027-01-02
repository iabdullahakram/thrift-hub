import Image from "next/image";
import { Localized } from "@/features/locale/localized";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function CatalogHero() {
  return (
    <section className="catalog-hero" aria-labelledby="catalog-title">
      <div className="catalog-hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> <Localized en="THE THRIFT HUB MARKETPLACE" ur="تھرفٹ ہب مارکیٹ"/></p>
        <h1 id="catalog-title"><Localized en="Find what feels" ur="وہ تلاش کریں"/><br/> <em><Localized en="like you." ur="جو آپ کو پسند ہو۔"/></em></h1>
        <p><Localized en="From a fresh start to a second story, discover new and pre-loved finds in one place." ur="نئی اور استعمال شدہ اشیاء ایک ہی جگہ دریافت کریں۔"/></p>
      </div>
      <div className="catalog-hero-photo"><Image src="/marketplace/boucle-chair.jpg" alt="Cream lounge chair, concept photograph" fill sizes="(max-width: 640px) 36vw, 350px" preload /><span><ArrowUpRight size={22} aria-hidden="true" /> The good find edit</span></div>
    </section>
  );
}

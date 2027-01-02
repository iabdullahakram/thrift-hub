import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function CatalogHero() {
  return (
    <section className="catalog-hero" aria-labelledby="catalog-title">
      <div className="catalog-hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> THE THRIFT HUB MARKETPLACE</p>
        <h1 id="catalog-title">Find what feels<br /> <em>like you.</em></h1>
        <p>From a fresh start to a second story, discover new and pre-loved finds in one place.</p>
      </div>
      <div className="catalog-hero-photo"><Image src="/marketplace/boucle-chair.jpg" alt="Cream lounge chair, concept photograph" fill sizes="(max-width: 640px) 36vw, 350px" preload /><span><ArrowUpRight size={22} aria-hidden="true" /> The good find edit</span></div>
    </section>
  );
}

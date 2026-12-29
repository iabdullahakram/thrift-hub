"use client";

import { ArrowRight, Handbag } from "@phosphor-icons/react";


export function SellerCta() {
  return (
    <section className="seller-cta" id="sell" aria-labelledby="seller-title">
      <div className="seller-cta-mark">
        <Handbag aria-hidden="true" size={28} weight="duotone" />
      </div>
      <div>
        <p className="eyebrow">YOUR GOOD THINGS, GO FURTHER</p>
        <h2 id="seller-title">Ready to pass it on?</h2>
        <p>Give your pieces a second story, with a little help from us.</p>
      </div>
      <a className="button-dark" href="mailto:hello@thrifthub.pk">
        Start selling
        <ArrowRight aria-hidden="true" size={16} />
      </a>
    </section>
  );
}

"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { drops } from "../data/product-drops";
import { DropCard } from "./drop-card";

export function DropsSection() {
  return (
    <section className="drops-section" id="drops" aria-labelledby="drops-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            THE LAHORE WINTER EDIT
          </p>
          <h2 id="drops-title">
            The Lahore <em>drop.</em>
          </h2>
        </div>
        <a className="text-link" href="#drops">
          See all the good stuff
          <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>
      <div className="drop-grid">
        {drops.map((item, index) => (
          <DropCard key={item.name} item={item} index={index} />
        ))}
      </div>
      <p className="drops-footnote">
        <span className="live-dot" /> Handpicked, checked, and ready to be
        loved again.
      </p>
    </section>
  );
}

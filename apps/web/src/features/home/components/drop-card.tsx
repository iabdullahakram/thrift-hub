"use client";

import { Cube, Scan, SealCheck, Sparkle } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import type { ProductDrop } from "../data/product-drops";

export function DropCard({ item, index }: { item: ProductDrop; index: number }) {
  const ProductIcon = item.icon;

  return (
    <motion.article
      className="drop-card"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className={`product-art product-art-${item.art}`}>
        <span className="product-tag">{item.tag}</span>
        <button
          className="save-item"
          aria-label={`Save ${item.name}`}
          type="button"
        >
          <span aria-hidden="true">+</span>
        </button>
        <div className="product-illustration">
          <ProductIcon
            aria-hidden="true"
            size={96}
            weight="duotone"
          />
        </div>
        <span className="mode-pill">
          {item.mode === "3D" ? (
            <Cube aria-hidden="true" size={13} weight="duotone" />
          ) : (
            <Scan aria-hidden="true" size={13} weight="regular" />
          )}
          {item.mode}
        </span>
        <span className="condition-pill">
          <Sparkle aria-hidden="true" size={13} weight="duotone" />
          AI {item.score}/10
        </span>
      </div>
      <div className="product-details">
        <div className="product-kind">{item.kind}</div>
        <div className="product-title-row">
          <h3>{item.name}</h3>
          <span className="product-price">
            <small>PKR</small> {item.price}
          </span>
        </div>
        <div className="seller-row">
          <span className="seller-verified">
            <SealCheck aria-hidden="true" size={16} weight="fill" />
            {item.seller}
          </span>
          <span className="one-of-one">1 of 1</span>
        </div>
      </div>
    </motion.article>
  );
}

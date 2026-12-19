"use client";

import "./StorySections.css";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  ClockCountdown,
  Cube,
  Handbag,
  Handshake,
  MapPin,
  QrCode,
  Scan,
  SealCheck,
  ShieldCheck,
  Sparkle,
  TShirt,
} from "@phosphor-icons/react";

const drops = [
  {
    name: "The olive trench",
    kind: "ARCHIVE OUTERWEAR",
    price: "18,500",
    score: "9.4",
    mode: "3D",
    seller: "Nida’s Edit",
    icon: TShirt,
    art: "coat",
    tag: "ONE OF ONE",
  },
  {
    name: "Studio chair, 1978",
    kind: "SLOW LIVING",
    price: "32,000",
    score: "9.1",
    mode: "Lite 2D",
    seller: "Form & Found",
    icon: Armchair,
    art: "chair",
    tag: "FOUND IN GULBERG",
  },
  {
    name: "Pocket film camera",
    kind: "ANALOG OBJECTS",
    price: "12,800",
    score: "9.7",
    mode: "3D",
    seller: "Sunday Supply",
    icon: Camera,
    art: "camera",
    tag: "TESTED & READY",
  },
  {
    name: "Everyday suede tote",
    kind: "GOOD THINGS, AGAIN",
    price: "9,400",
    score: "8.9",
    mode: "Lite 2D",
    seller: "Khaas Archive",
    icon: Handbag,
    art: "tote",
    tag: "JUST DROPPED",
  },
];

const trustSteps = [
  {
    number: "01",
    title: "AI Condition & Flaw Pins",
    description:
      "See the wear, zoom the details, and know exactly what you’re getting.",
    icon: Scan,
    accent: "step-blue",
  },
  {
    number: "02",
    title: "Guardrailed Bargaining",
    description:
      "Make a fair offer with clear limits. No awkward back-and-forth.",
    icon: Handshake,
    accent: "step-ochre",
  },
  {
    number: "03",
    title: "48h Escrow & QR Handover",
    description:
      "Your payment stays protected until your item is safely in hand.",
    icon: ShieldCheck,
    accent: "step-pine",
  },
];

export default function StorySections() {
  const [previewMode, setPreviewMode] = useState<"lite" | "interactive">("lite");

  return (
    <div className="story-shell">
      <section className="hero-section" aria-labelledby="hero-title">
        <motion.div
          className="hero-copy"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eyebrow">
            <span className="eyebrow-line" />
            A NEW WAY TO FIND YOUR NEXT FAVOURITE
          </div>
          <h1 id="hero-title">
            Pre-loved in Lahore,
            <br />
            <em>verified by AI</em> &amp; protected by Escrow.
          </h1>
          <p className="hero-intro">
            The pieces with a past deserve a better way forward. Find yours,
            with every detail in the open.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#drops">
              Explore Drops
              <ArrowUpRight
                aria-hidden="true"
                className="ms-1"
                size={17}
                weight="bold"
              />
            </a>
            <a className="button-secondary" href="#sell">
              Sell an Item
              <ArrowRight aria-hidden="true" size={16} weight="regular" />
            </a>
          </div>
          <div className="hero-proof">
            <span className="escrow-pill">
              <span className="pulse-dot" />
              48h Escrow Active
            </span>
            <span className="proof-caption">A little more peace of mind.</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-art">
            <div className="hero-art-topline">
              <span>OBJECTS WITH A SECOND STORY</span>
              <span>01 / 04</span>
            </div>
            <div className="hero-sun" />
            <div className="hero-art-orbit hero-art-orbit-one" />
            <div className="hero-art-orbit hero-art-orbit-two" />
            <div className="hero-product-mark">
              <Handbag aria-hidden="true" size={142} weight="duotone" />
            </div>
            <div className="hero-art-caption">
              <span>THE EVERYDAY ICON</span>
              <strong>Made to be found again.</strong>
            </div>
            <div className="floating-score">
              <span className="score-icon">
                <Sparkle aria-hidden="true" size={15} weight="duotone" />
              </span>
              <span>
                <small>AI CONDITION</small>
                <strong>9.4 <i>/ 10</i></strong>
              </span>
              <Check aria-hidden="true" className="score-check" size={16} weight="bold" />
            </div>
            <div className="floating-location">
              <MapPin aria-hidden="true" size={14} weight="fill" />
              Lahore, PK
            </div>
          </div>
          <div className="hero-visual-note">
            <span>NOT NEW. JUST NEW TO YOU.</span>
            <span>CURATED IN LAHORE ↗</span>
          </div>
        </motion.div>
        <div className="hero-index" aria-hidden="true">
          TH / 01
        </div>
      </section>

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
          {drops.map((item, index) => {
            const ProductIcon = item.icon;
            return (
              <motion.article
                className="drop-card"
                key={item.name}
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
          })}
        </div>
        <p className="drops-footnote">
          <span className="live-dot" /> Handpicked, checked, and ready to be
          loved again.
        </p>
      </section>

      <section className="trust-section" id="trust" aria-labelledby="trust-title">
        <div className="trust-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            LESS GUESSWORK. MORE GOOD.
          </p>
          <h2 id="trust-title">
            Trust is part of <em>the find.</em>
          </h2>
          <p className="trust-intro">
            Thoughtful tools at every step, so the only surprise is how much you
            love it.
          </p>
        </div>
        <div className="trust-steps">
          {trustSteps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <motion.article
                className="trust-step"
                key={step.number}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="step-topline">
                  <span>{step.number}</span>
                  <span className="step-line" />
                </div>
                <div className={`step-icon ${step.accent}`}>
                  <StepIcon aria-hidden="true" size={25} weight="duotone" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            );
          })}
        </div>
        <div className="escrow-note">
          <ShieldCheck
            aria-hidden="true"
            className="me-1"
            size={17}
            weight="duotone"
          />
          <span className="ps-1 pe-1">
            Payment is released only after the handover is confirmed.
          </span>
          <ClockCountdown aria-hidden="true" size={16} weight="regular" />
        </div>
      </section>

      <section className="experience-section" aria-labelledby="experience-title">
        <div className="experience-copy">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-line" />
            YOUR SPACE, YOUR WAY
          </p>
          <h2 id="experience-title">
            See the detail.
            <br />
            <em>Feel the difference.</em>
          </h2>
          <p>
            Browse light on any phone, or step into an interactive view when
            you want to get closer.
          </p>
          <div className="experience-toggle" aria-label="Choose item preview">
            <button
              aria-pressed={previewMode === "lite"}
              className={previewMode === "lite" ? "active" : ""}
              onClick={() => setPreviewMode("lite")}
              type="button"
            >
              <Scan aria-hidden="true" size={15} />
              Lite 2D
            </button>
            <button
              aria-pressed={previewMode === "interactive"}
              className={previewMode === "interactive" ? "active" : ""}
              onClick={() => setPreviewMode("interactive")}
              type="button"
            >
              <Cube aria-hidden="true" size={15} />
              Interactive 3D
            </button>
          </div>
          <div className="experience-footnote">
            <span className="device-indicator" />
            {previewMode === "lite"
              ? "Optimised for every device"
              : "Turn it around. Check every angle."}
          </div>
        </div>
        <div
          className={`experience-preview ${
            previewMode === "interactive" ? "is-interactive" : ""
          }`}
          aria-live="polite"
        >
          <div className="preview-toolbar">
            <span className="preview-window-dots">
              <i />
              <i />
              <i />
            </span>
            <span>ITEM VIEWER / 01</span>
            <span className="preview-zoom">↗</span>
          </div>
          <motion.div
            animate={
              previewMode === "interactive"
                ? { rotateY: -18, rotateX: 4, scale: 1.04 }
                : { rotateY: 0, rotateX: 0, scale: 1 }
            }
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="preview-object"
          >
            <Handbag aria-hidden="true" size={150} weight="duotone" />
          </motion.div>
          <div className="preview-flaw-pin pin-one">
            <span />
            <small>Soft patina</small>
          </div>
          <div className="preview-flaw-pin pin-two">
            <span />
            <small>Stitching intact</small>
          </div>
          <div className="preview-bottom">
            <span>
              <span className="preview-green-dot" />
              CONDITION PIN 02
            </span>
            <span>
              <QrCode aria-hidden="true" size={15} />
              DETAILS
            </span>
          </div>
          <div className="preview-caption">
            {previewMode === "lite" ? "A clear view, without the wait." : "A little closer, from every side."}
          </div>
        </div>
      </section>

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

      <footer className="site-footer">
        <a className="footer-wordmark" href="#">
          Thrift <span>Hub</span>
        </a>
        <span>Thoughtful finds. A little more trust.</span>
        <a href="#trust">
          How it works <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </footer>
    </div>
  );
}

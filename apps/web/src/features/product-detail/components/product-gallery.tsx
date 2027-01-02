"use client";

import Image from "next/image";
import { useLocale } from "@/features/locale/locale-provider";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cube, MagnifyingGlassPlus, Scan, X } from "@phosphor-icons/react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import type { Product } from "@/features/marketplace/data/sample-products";

type View = "photo" | "detail" | "concept";

export function ProductGallery({ product }: { product: Product }) {
  const {t}=useLocale();
  const [view, setView] = useState<View>("photo");
  const [zoomOpen, setZoomOpen] = useState(false);
  const reduced = useReducedMotion();
  const options: { value: View; label: React.ReactNode }[] = [{ value: "photo", label: <><Scan size={16} aria-hidden="true" /> {t("Full photo")}</> }, { value: "detail", label: t("Detail crop") }];
  if (product.mode === "3D concept") options.push({ value: "concept", label: <><Cube size={16} aria-hidden="true" /> {t("3D concept")}</> });
  return (
    <section className="product-gallery" aria-labelledby="gallery-title">
      <div className="gallery-heading"><h2 id="gallery-title">{t("Take a closer look.")}</h2><SegmentedControl<View> value={view} onChange={setView} options={options} label="Product view" /></div>
      <div className="gallery-stage" data-view={view}>
        <motion.div className="gallery-photo" animate={{ rotateY: view === "concept" && !reduced ? -10 : 0, rotateX: view === "concept" && !reduced ? 3 : 0 }} transition={{ duration: reduced ? 0 : .32, ease: [.22, 1, .36, 1] }}>
          <Image src={product.image} alt={product.alt} fill sizes="(max-width: 900px) 94vw, 650px" preload />
        </motion.div>
        <span className="gallery-label">{view === "concept" ? "3D concept · photo simulation" : view === "detail" ? "Crop of the same concept photo" : "Illustrative product photograph"}</span>
        <IconButton className="gallery-zoom" aria-label="Enlarge product photograph" onClick={() => setZoomOpen(true)}><MagnifyingGlassPlus size={22} aria-hidden="true" /></IconButton>
      </div>
      <p className="gallery-note" role="status">{view === "concept" ? "This is a visual simulation. No generated mesh is available for this sample." : view === "detail" ? "A closer crop of the same image, not a second angle or verified defect." : "Concept imagery is not seller evidence. Original seller photos will be required for live listings."}</p>
      <Dialog id="product-photo-dialog" open={zoomOpen} onOpenChange={setZoomOpen} labelledBy="product-photo-title">
        <div className="catalog-drawer-top"><h2 id="product-photo-title">{product.name}</h2><IconButton aria-label="Close photograph" onClick={() => setZoomOpen(false)}><X size={20} aria-hidden="true" /></IconButton></div>
        <div className="gallery-enlarged"><Image src={product.image} alt={product.alt} fill sizes="480px" /></div>
        <p className="gallery-note">Concept photograph · not verified item evidence.</p>
      </Dialog>
    </section>
  );
}

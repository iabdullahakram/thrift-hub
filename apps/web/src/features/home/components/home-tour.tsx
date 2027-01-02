"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Compass, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/features/locale/locale-provider";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { TOUR_EVENT, TOUR_STORAGE_KEY, tourSteps } from "../data/tour-steps";

type TourMode = "closed" | "welcome" | "tour";

export function HomeTour() {
  const {t}=useLocale();
  const [mode, setMode] = useState<TourMode>("closed");
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const current = tourSteps[step];
  const restoreFocus = useRef(false);
  const nextRef = useCallback((node: HTMLButtonElement | null) => { node?.focus({ preventScroll: true }); }, []);
  const launcherRef = useCallback((node: HTMLButtonElement | null) => { if (node && restoreFocus.current) { node.focus({ preventScroll: true }); restoreFocus.current = false; } }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let dismissed = false;
      try { dismissed = localStorage.getItem(TOUR_STORAGE_KEY) === "seen"; } catch { /* storage may be disabled */ }
      if (!dismissed) setMode("welcome");
    });
    function startTour() { setStep(0); setMode("tour"); }
    window.addEventListener(TOUR_EVENT, startTour);
    return () => { cancelAnimationFrame(frame); window.removeEventListener(TOUR_EVENT, startTour); };
  }, []);

  useEffect(() => {
    if (mode !== "tour") return;
    const primary = document.getElementById(current.target);
    const element = primary?.getClientRects().length && primary.getBoundingClientRect().width ? primary : document.getElementById(current.fallback);
    if (!element) return;
    element.dataset.tourHighlight = "true";
    element.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
    return () => { delete element.dataset.tourHighlight; };
  }, [mode, current, reduced]);

  function dismiss() {
    try { localStorage.setItem(TOUR_STORAGE_KEY, "seen"); } catch { /* still dismiss for this visit */ }
    restoreFocus.current = true;
    setMode("closed");
  }

  return (
    <aside className="home-tour" aria-label="Thrift Hub site tour">
      <AnimatePresence initial={false} mode="wait">
        {mode === "closed" ? (
          <motion.button key="launcher" ref={launcherRef} type="button" className="tour-launcher" onClick={() => { setStep(0); setMode("tour"); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Compass size={21} aria-hidden="true" /> {t("Site tour")}</motion.button>
        ) : (
          <motion.div key="panel" className="tour-panel" initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : 8 }} transition={{ duration: reduced ? 0 : 0.24 }}>
            <div className="tour-topline"><span><Compass size={20} weight="duotone" aria-hidden="true" /> {mode === "welcome" ? "First time here?" : `Site tour · ${step + 1} of ${tourSteps.length}`}</span><IconButton aria-label="Dismiss site tour" onClick={dismiss}><X size={17} aria-hidden="true" /></IconButton></div>
            {mode === "tour" && <div role="progressbar" aria-label="Site tour progress" aria-valuemin={0} aria-valuemax={tourSteps.length} aria-valuenow={step + 1} className="tour-progress"><span style={{ width: `${(step + 1) / tourSteps.length * 100}%` }} /></div>}
            <div aria-live="polite" className="tour-copy">
              <h2>{mode === "welcome" ? "Welcome to Thrift Hub." : t(current.title,current.titleUr)}</h2>
              <p>{mode === "welcome" ? "Take a quick tour to see where everything is — or explore at your own pace." : t(current.detail,current.detailUr)}</p>
            </div>
            <div className="tour-actions">
              {mode === "welcome" ? <><button type="button" className="tour-text-button" onClick={dismiss}>{t("Not now")}</button><Button variant="primary" onClick={() => { setStep(0); setMode("tour"); }}>{t("Start tour")} <ArrowRight size={16} aria-hidden="true" /></Button></> :
                <><button type="button" className="tour-text-button" disabled={step === 0} onClick={() => setStep((value) => value - 1)}><ArrowLeft size={16} aria-hidden="true" /> {t("Back")}</button><Button variant="primary" ref={nextRef} onClick={() => step === tourSteps.length - 1 ? dismiss() : setStep((value) => value + 1)}>{step === tourSteps.length - 1 ? t("Finish") : t("Next")} <ArrowRight size={16} aria-hidden="true" /></Button></>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}

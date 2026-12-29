"use client";

import { ShoppingCart, Storefront } from "@phosphor-icons/react";
import { motion } from "framer-motion";


export function ModeSwitch({ mode, setMode }: { mode: "buy" | "sell"; setMode: (mode: "buy" | "sell") => void }) {
  return (
    <div className="hidden items-center rounded-lg border border-hairline bg-paper p-0.5 sm:flex">
      {(["buy", "sell"] as const).map((item) => {
        const active = mode === item;
        const ModeIcon = item === "buy" ? ShoppingCart : Storefront;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={`relative cursor-pointer rounded-md px-3 py-1 text-xs font-semibold capitalize transition-colors ${
              active
                ? "text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId="nav-mode-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-md shadow-xs ${
                  item === "buy" ? "bg-cobalt" : "bg-[#C85A32]"
                }`}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <ModeIcon size={14} weight="duotone" />
              {item === "buy" ? "Buy" : "Sell"}
            </span>
          </button>
        );
      })}
    </div>
  );
}

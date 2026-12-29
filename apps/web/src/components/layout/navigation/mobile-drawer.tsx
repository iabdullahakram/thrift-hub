"use client";

import { Question, Plus } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { GlobalSearch } from "./global-search";

export function MobileDrawer({ mobileOpen, setMobileOpen }: { mobileOpen: boolean; setMobileOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  return (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="overflow-hidden border-t border-hairline bg-linen px-4 py-3 md:hidden"
        >
          <GlobalSearch />
          <div className="mt-3 flex items-center gap-2">
            <Link
              href="/sell"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-ink py-2 text-xs font-semibold text-linen"
            >
              <Plus size={14} weight="bold" />
              List an Item
            </Link>
            <Link
              href="/help"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-hairline bg-paper py-2 text-xs font-semibold text-ink"
            >
              <Question size={14} weight="duotone" />
              Help Center
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

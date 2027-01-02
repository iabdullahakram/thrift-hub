import { Localized } from "@/features/locale/localized";
import Link from "next/link";
import { Plus, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function SellLink() {
  return <Link href="/seller" id="nav-sell-target" className="nav-sell ui-button" data-variant="highlight"><Plus size={18} aria-hidden="true" /> <Localized en="Sell an item"/> <ArrowUpRight size={16} data-motion="directional" aria-hidden="true" /></Link>;
}

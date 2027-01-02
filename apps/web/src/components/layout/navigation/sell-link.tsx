import Link from "next/link";
import { Plus, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function SellLink() {
  return <Link href="/#sell" className="nav-sell ui-button" data-variant="highlight"><Plus size={18} aria-hidden="true" /> Sell an item <ArrowUpRight size={16} data-motion="directional" aria-hidden="true" /></Link>;
}

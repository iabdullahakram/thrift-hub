import Link from "next/link";
import { Heart, ShoppingBag, Package } from "@phosphor-icons/react/dist/ssr";
import { Localized } from "@/features/locale/localized";
export function CommerceLinks() { return <nav className="commerce-links" aria-label="Shopping center">
 <Link href="/wishlist"><Heart size={20}/><Localized en="Saved finds" ur="محفوظ اشیاء"/></Link>
 <Link href="/cart"><ShoppingBag size={20}/><Localized en="Shopping bag" ur="خریداری کا بیگ"/></Link>
 <Link href="/orders"><Package size={20}/><Localized en="Orders" ur="آرڈرز"/></Link>
 </nav>; }

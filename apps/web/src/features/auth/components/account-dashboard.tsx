import Link from "next/link";
import { Localized } from "@/features/locale/localized";
import { redirect } from "next/navigation";
import { Heart, Storefront, ShoppingBag, ShieldCheck, SignOut, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "../lib/actions";
import { ProfileForm } from "./profile-form";
export async function AccountDashboard() {
  const supabase = await createClient();
  if (!supabase) redirect("/login");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile, error } = await supabase.from("profiles").select("display_name,account_mode").eq("id", user.id).maybeSingle();
  const hintedName = typeof user.user_metadata.display_name === "string" ? user.user_metadata.display_name.slice(0,60) : "";
  const name = profile?.display_name ?? hintedName;
  const mode = profile?.account_mode === "seller" || (!profile && user.user_metadata.account_mode === "seller") ? "seller" : "buyer";
  return <div className="market-page account-page"><div className="account-banner"><div><p className="eyebrow"><span className="eyebrow-line"/> <Localized en="YOUR THRIFT HUB" ur="آپ کا تھرفٹ ہب"/></p><h1>{name ? `Hello, ${name}.` : "Welcome to your account."}</h1><p>Manage your profile and choose how you participate in the marketplace.</p></div><form action={signOut}><button className="ui-button" data-variant="highlight" type="submit"><SignOut size={20} aria-hidden="true"/> <Localized en="Sign out"/></button></form></div><div className="account-grid"><section className="account-card"><h2><ShieldCheck size={26} weight="duotone" aria-hidden="true"/> <Localized en="Your profile"/></h2><p className="account-email">{user.email}</p>{error && <p className="auth-feedback" role="alert">Profile data could not be loaded. Try again later.</p>}{!profile && !error && <p className="catalog-note">Save your profile to finish setup.</p>}<ProfileForm name={name} mode={mode}/></section><section className="account-card"><h2><ShoppingBag size={26} weight="duotone" aria-hidden="true"/> <Localized en="Buyer space"/></h2><p>Browse the marketplace and return to saved finds. Saves and bag are still visit-only.</p><Link className="account-shortcut" href="/explore"><ShoppingBag size={20} aria-hidden="true"/> Browse finds <ArrowUpRight size={16} aria-hidden="true"/></Link><Link className="account-shortcut" href="/explore?saved=1"><Heart size={20} aria-hidden="true"/> <Localized en="Saved finds"/> <ArrowUpRight size={16} aria-hidden="true"/></Link><h2><Storefront size={26} weight="duotone" aria-hidden="true"/> <Localized en="Seller space"/></h2><p><Localized en="Choose seller as your account preference to unlock listing management. Save your profile before entering the studio." ur="اشیا سنبھالنے کے لیے فروخت کنندہ منتخب کریں اور پروفائل محفوظ کریں۔"/></p><Link id="account-studio" className="account-shortcut" href="/seller"><Storefront size={20}/><Localized en="Seller studio"/> <ArrowUpRight size={16}/></Link><Link className="account-shortcut" href="/help#selling">Seller guidance <ArrowUpRight size={16} aria-hidden="true"/></Link><Link className="account-shortcut" href="/reset-password">Change password <ArrowUpRight size={16} aria-hidden="true"/></Link></section></div></div>;
}

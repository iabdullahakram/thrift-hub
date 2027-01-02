import Image from "next/image";
import Link from "next/link";
import { Localized } from "@/features/locale/localized";
import { ArrowUpRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

export function AuthShell({ title, subtitle, titleUr, subtitleUr, children }: { title: string; subtitle: string; titleUr?: string; subtitleUr?: string; children: React.ReactNode }) {
  return <section className="auth-shell market-page">
    <div className="auth-editorial"><Image src="/marketplace/leather-jacket.jpg" alt="Warm leather jacket, concept marketplace photography" fill sizes="(max-width: 850px) 90vw, 550px" /><div className="auth-editorial-copy"><span className="auth-lime-label"><ShieldCheck size={19} weight="duotone" aria-hidden="true" /> <Localized en="Your marketplace, your account." ur="آپ کی مارکیٹ، آپ کا اکاؤنٹ۔"/></span><h2><Localized en="Good finds." ur="اچھی اشیاء۔"/><br/><Localized en="Better stories." ur="بہتر کہانیاں۔"/></h2><p><Localized en="Buy new, find pre-loved, or begin your seller journey." ur="نئی یا استعمال شدہ اشیاء خریدیں، یا فروخت شروع کریں۔"/></p><Link href="/help"><Localized en="Help centre"/> <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div>
    <div className="auth-panel"><p className="eyebrow"><span className="eyebrow-line"/> <Localized en="THRIFT HUB ACCOUNT" ur="تھرفٹ ہب اکاؤنٹ"/></p><h1><Localized en={title} ur={titleUr}/></h1><p className="auth-subtitle"><Localized en={subtitle} ur={subtitleUr}/></p>{children}</div>
  </section>;
}

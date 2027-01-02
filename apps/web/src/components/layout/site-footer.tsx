import Link from "next/link";
import { Localized } from "@/features/locale/localized";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="footer-inner">
        <div className="footer-intro"><Link className="footer-wordmark" href="/">thrift<span>hub.</span></Link><p><Localized en="Good things go around."/></p><span>New &amp; pre-loved marketplace prototype.</span></div>
        <div className="footer-links"><h2><Localized en="Discover"/></h2><Link href="/explore"><Localized en="Shop collections"/></Link><Link href="/explore"><Localized en="Latest sample finds"/></Link><Link href="/#product-lab"><Localized en="Product lab"/></Link></div>
        <div className="footer-links"><h2><Localized en="Learn"/></h2><Link href="/help"><Localized en="Help centre"/></Link><Link href="/help/rules"><Localized en="Marketplace rules"/></Link><Link href="/#guides"><Localized en="Buyer & seller guides"/></Link><Link href="/#trust"><Localized en="Trust & condition"/></Link><Link href="https://github.com/iabdullahakram/thrift-hub" target="_blank" rel="noopener noreferrer">GitHub</Link><Link href="/#sell"><Localized en="For sellers"/></Link></div>
        <a className="footer-back" href="#market-navigation"><Localized en="Back to top"/> <ArrowUpRight aria-hidden="true" size={19} /></a>
      </div>
      <div className="footer-bottom"><span>Thrift Hub · Academic marketplace prototype</span><span>Designed for buying, selling &amp; discovering.</span></div>
    </footer>
  );
}

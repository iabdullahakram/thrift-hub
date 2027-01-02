import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-intro"><Link className="footer-wordmark" href="/">thrift<span>hub.</span></Link><p>Good things go around.</p><span>New &amp; pre-loved marketplace prototype.</span></div>
        <div className="footer-links"><h2>Discover</h2><Link href="/explore">Shop collections</Link><Link href="/explore">Latest sample finds</Link><Link href="/#product-lab">Product lab</Link></div>
        <div className="footer-links"><h2>Learn</h2><Link href="/#guides">Buyer &amp; seller guides</Link><Link href="/#trust">Trust &amp; condition</Link><Link href="/#sell">For sellers</Link></div>
        <a className="footer-back" href="#market-navigation">Back to top <ArrowUpRight aria-hidden="true" size={19} /></a>
      </div>
      <div className="footer-bottom"><span>Thrift Hub · Academic marketplace prototype</span><span>Designed for buying, selling &amp; discovering.</span></div>
    </footer>
  );
}

import Link from "next/link";
import Image from "next/image";

export function BrandLink() {
  return <Link href="/" className="market-brand" aria-label="Thrift Hub home"><span className="market-brand-mark"><Image src="/WebLogo.jpeg" alt="" width={64} height={64} className="market-brand-image" /></span><span className="market-brand-wordmark">thrift<span>hub.</span></span></Link>;
}

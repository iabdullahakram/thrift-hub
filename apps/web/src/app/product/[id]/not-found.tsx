import Link from "next/link";

export default function ProductNotFound() {
  return <div className="market-page"><div className="catalog-empty"><h1>This find is unavailable.</h1><p>It may not be part of the sample marketplace. Discover something else instead.</p><Link href="/explore" className="ui-button" data-variant="primary">Explore the market</Link></div></div>;
}

import { CheckCircle, Info } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/features/marketplace/data/sample-products";

export function ProductConditionReport({ product }: { product: Product }) {
  return (
    <section className="condition-report" aria-labelledby="condition-heading">
      <div className="condition-copy"><Badge tone="highlight">CONDITION &amp; DETAILS</Badge><h2 id="condition-heading">Know before you choose.</h2><p>Condition details should make buying and selling clearer. This report demonstrates the future layout only.</p></div>
      <div className="condition-panel">
        <div><h3><CheckCircle size={22} aria-hidden="true" /> Example condition: {product.detail}</h3><ul>{product.conditionNotes.map((note) => <li key={note}>{note}</li>)}</ul></div>
        <div><h3>Product details</h3><dl>{product.specifications.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
        <p className="condition-disclaimer"><Info size={18} aria-hidden="true" /> No AI score, seller verification or actual inspection is claimed.</p>
      </div>
    </section>
  );
}

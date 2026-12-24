import Link from "next/link";
import { PRODUCTS, formatNaira } from "@/lib/products";
import { ClockIcon } from "./Icons";

export default function WeddingCollection() {
  const weddingCakes = PRODUCTS.filter((p) => p.occasions.includes("Wedding"));
  return (
    <>
      <div className="wedding-grid">
        {weddingCakes.map((p) => (
          <Link key={p.slug} href={`/cakes/${p.slug}`} className="wcard">
            <img src={p.image} alt={p.name} loading="lazy" />
            <div className="wcard-body">
              <h3>{p.name}</h3>
              <span>From {formatNaira(p.price)}</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="notice" style={{ marginTop: 22 }}>
        <ClockIcon />
        <span>
          <strong>Plan ahead:</strong> wedding cakes need at least one week pre-order. For large
          or traditional cakes we advise two weeks so we can order flowers and build your tier
          structure.
        </span>
      </div>
    </>
  );
}

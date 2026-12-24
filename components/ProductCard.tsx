import Link from "next/link";
import { formatNaira, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/cakes/${product.slug}`} className="pcard">
      <div className="pcard-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge ? <span className="pcard-badge">{product.badge}</span> : null}
      </div>
      <div className="pcard-body">
        <h3>{product.name}</h3>
        <p>{product.blurb}</p>
        <div className="pcard-foot">
          {product.price === null ? (
            <span className="pcard-price">Price on request</span>
          ) : (
            <span className="pcard-price">
              <small>From</small>
              {formatNaira(product.price)}
            </span>
          )}
          <span className="pcard-link">View cake →</span>
        </div>
      </div>
    </Link>
  );
}

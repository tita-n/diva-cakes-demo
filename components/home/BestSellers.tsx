import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "../ProductCard";
import { ArrowRightIcon } from "../Icons";

export default function BestSellers() {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  const more = PRODUCTS.filter((p) => !p.bestSeller).slice(0, 4);
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Loved by Lagos</span>
          <h2>Best sellers</h2>
          <p>Our most ordered cakes, ready to customise with your flavour and message.</p>
        </div>
        <div className="products">
          {bestSellers.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="products" style={{ marginTop: 14 }}>
          {more.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
          <Link href="/cakes" className="btn btn-primary">
            See all cakes & treats
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

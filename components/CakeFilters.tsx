"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { OCCASIONS, TYPES, type Product } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function CakeFilters({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const initialOccasion = params.get("occasion") || "All";
  const initialType = params.get("type") || "All";

  const [occasion, setOccasion] = useState(
    (OCCASIONS as readonly string[]).includes(initialOccasion) ? initialOccasion : "All"
  );
  const [type, setType] = useState(
    (TYPES as readonly string[]).includes(initialType) ? initialType : "All"
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const okOcc = occasion === "All" || p.occasions.includes(occasion as never);
      const okType = type === "All" || p.types.includes(type as never);
      return okOcc && okType;
    });
  }, [products, occasion, type]);

  const reset = () => {
    setOccasion("All");
    setType("All");
  };

  return (
    <>
      <div className="filters">
        <div className="filter-row">
          <span className="filter-label">By occasion</span>
          <div className="chips" role="group" aria-label="Filter by occasion">
            {["All", ...OCCASIONS].map((o) => (
              <button
                key={o}
                className={`chip${occasion === o ? " active" : ""}`}
                onClick={() => setOccasion(o)}
                aria-pressed={occasion === o}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <span className="filter-label">By type</span>
          <div className="chips" role="group" aria-label="Filter by cake type">
            {["All", ...TYPES].map((t) => (
              <button
                key={t}
                className={`chip${type === t ? " active" : ""}`}
                onClick={() => setType(t)}
                aria-pressed={type === t}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-meta">
          <span>
            Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "cake" : "cakes"}
          </span>
          {occasion !== "All" || type !== "All" ? (
            <button className="link-btn" onClick={reset}>
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <p>No cakes match these filters yet. Try another occasion or type, or ask us on WhatsApp for a custom design.</p>
          <button className="btn btn-primary btn-sm" onClick={reset}>
            Show all cakes
          </button>
        </div>
      ) : (
        <div className="products wide">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}

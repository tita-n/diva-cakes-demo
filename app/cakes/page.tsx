import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import CakeFilters from "@/components/CakeFilters";

export const metadata: Metadata = {
  title: "Cakes & Treats",
  description:
    "Browse Diva Cakes celebration cakes, wedding cakes, cupcakes, loaf cakes and cake in a can. Filter by occasion and cake type.",
};

export default function CakesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Cakes</span>
          </div>
          <span className="eyebrow">The collection</span>
          <h1>Cakes & treats for every celebration</h1>
          <p>
            Filter by occasion or cake type. Every decorated cake is baked to order with 24
            hours notice and delivered across Lagos.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 34 }}>
        <div className="wrap">
          <Suspense fallback={<p>Loading cakes…</p>}>
            <CakeFilters products={PRODUCTS} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

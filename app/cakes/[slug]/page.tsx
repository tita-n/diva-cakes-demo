import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct } from "@/lib/products";
import ProductOrderPanel from "@/components/ProductOrderPanel";
import ProductCard from "@/components/ProductCard";
import { waLink } from "@/lib/site";
import { HeartIcon, InfoIcon, WhatsAppIcon } from "@/components/Icons";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Cake not found" };
  return {
    title: product.name,
    description: `${product.name} ${
      product.price === null ? "on request" : `from \u20A6${product.price.toLocaleString("en-NG")}`
    } at Diva Cakes, Lagos. ${product.blurb}`,
  };
}

export default async function CakeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.occasions.some((o) => product.occasions.includes(o))
  ).slice(0, 4);

  return (
    <>
      <section className="section" style={{ paddingTop: 26, paddingBottom: 30 }}>
        <div className="wrap">
          <div className="crumbs" style={{ marginBottom: 14 }}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/cakes">Cakes</Link>
            <span>/</span>
            <span>{product.name}</span>
          </div>
          <div className="product">
            <div>
              <div className="product-media">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="notice" style={{ marginTop: 16 }}>
                <InfoIcon />
                <span>
                  <strong>24 hours notice</strong> for decorated cakes. Same-day delivery is
                  available across Lagos for ready items and selected cakes.
                </span>
              </div>
            </div>
            <ProductOrderPanel product={product} />
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section" style={{ paddingTop: 10 }}>
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">You may also like</span>
              <h2>More for the same occasion</h2>
            </div>
            <div className="products wide">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="cta-band">
            <div className="cta-band-copy">
              <h2>Need a custom version of this cake?</h2>
              <p>Send us a photo or idea on WhatsApp. We will design around your theme and budget.</p>
            </div>
            <div className="btn-row">
              <a
                className="btn btn-wa"
                href={waLink(`Hello Diva Cakes! I have a question about the ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Chat with us
              </a>
              <Link href="/order" className="btn btn-light">
                <HeartIcon />
                Order form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

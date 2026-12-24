import type { Metadata } from "next";
import { waLink } from "@/lib/site";
import WeddingForm from "@/components/WeddingForm";
import WeddingCollection from "@/components/WeddingCollection";
import WeddingValues from "@/components/WeddingValues";
import WeddingAside from "@/components/WeddingAside";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Wedding Cakes",
  description:
    "Luxury white and traditional wedding cakes by Diva Cakes, Lagos. Tiered cakes with hand-made sugar flowers, delivered and set up at your venue.",
};

export default function WeddingsPage() {
  return (
    <>
      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="wedding-hero">
            <img src="https://divacakes.com.ng/cdn/shop/files/woo-24196-0.jpg?v=1794864383&width=1200" alt="Four-tier white wedding cake with roses" />
            <div className="wedding-hero-inner">
              <span className="eyebrow">Weddings at Diva Cakes</span>
              <h1>Cakes for your forever day</h1>
              <p>
                Elegant white wedding cakes and richly detailed traditional cakes, designed with
                you and set up at your venue across Lagos.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a href="#enquiry" className="btn btn-light">
                  Start your enquiry
                </a>
                <a
                  className="btn btn-wa"
                  href={waLink("Hello Diva Cakes! We would like to plan a wedding cake.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 24 }}>
        <div className="wrap">
          <WeddingValues />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Wedding collection</span>
            <h2>Signature wedding cakes</h2>
            <p>
              From intimate court weddings to grand traditional ceremonies. Every cake is priced
              from the amount shown and customised to your guest count.
            </p>
          </div>
          <WeddingCollection />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Wedding enquiry</span>
            <h2>Tell us about your day</h2>
            <p>Share a few details and our wedding team will reply with ideas and a quote.</p>
          </div>
          <div className="order-layout">
            <WeddingForm />
            <WeddingAside />
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import OrderForm from "@/components/order/OrderForm";
import { SITE, waLink } from "@/lib/site";
import {
  ClockIcon,
  InfoIcon,
  MailIcon,
  MapPinIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Order & Contact",
  description:
    "Place a cake order with Diva Cakes. Choose cake type, size, flavour, date needed and your cake message. Same-day delivery in Lagos, 24 hours notice for decorated cakes.",
};

export default function OrderPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Order</span>
          </div>
          <span className="eyebrow">Order & contact</span>
          <h1>Let&apos;s plan your cake</h1>
          <p>
            Fill the form below and send it on WhatsApp. We confirm price, delivery fee and
            timing before you pay.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="notice" style={{ marginBottom: 22 }}>
            <InfoIcon />
            <span>
              <strong>Same-day delivery in Lagos.</strong> Decorated cakes need 24 hours
              pre-order. For events today, message us early and we will check what is available.
            </span>
          </div>

          <div className="order-layout">
            <Suspense fallback={<p>Loading order form…</p>}>
              <OrderForm />
            </Suspense>

            <aside className="order-side">
              <div className="info-card">
                <h3>Contact us</h3>
                <ul>
                  <li>
                    <WhatsAppIcon />
                    <span>
                      WhatsApp:{" "}
                      <a
                        href={waLink("Hello Diva Cakes! I would like to place an order.")}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {SITE.whatsappDisplay}
                      </a>
                    </span>
                  </li>
                  <li>
                    <MailIcon />
                    <span>
                      Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                    </span>
                  </li>
                  <li>
                    <MapPinIcon />
                    <span>
                      Head office: 63A Opebi Road, Salvation B/Stop, Ikeja, Lagos.
                    </span>
                  </li>
                  <li>
                    <ClockIcon />
                    <span>Mon–Sat · 8am–6pm</span>
                  </li>
                </ul>
              </div>

              <div className="info-card">
                <h3>Delivery & notice</h3>
                <ul>
                  <li>
                    <TruckIcon />
                    <span>Same-day delivery across Lagos from our mainland and island outlets.</span>
                  </li>
                  <li>
                    <ClockIcon />
                    <span>24 hours notice for decorated cakes and custom designs.</span>
                  </li>
                  <li>
                    <InfoIcon />
                    <span>Wedding and large tiered cakes need at least one week notice.</span>
                  </li>
                  <li>
                    <InfoIcon />
                    <span>
                      Delivery fee depends on your area. Pickup from any outlet is free.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="info-card">
                <h3>Our flavours</h3>
                <ul>
                  <li>
                    <InfoIcon />
                    <span>Diva Premium · Red Velvet · Double Delight · Strawberry</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";
import OutletsSection from "@/components/OutletsSection";
import AboutValues from "@/components/AboutValues";
import CtaBand from "@/components/CtaBand";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About & Outlets",
  description:
    "The Diva Cakes story and all our outlets across Lagos, Port Harcourt, Uyo and Magboro, with addresses and opening hours.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About & Outlets</span>
          </div>
          <span className="eyebrow">Our story</span>
          <h1>Freshly baked with care, for you</h1>
          <p>
            From one small kitchen to a family of outlets across Nigeria, Diva Cakes exists to
            make every celebration a little sweeter.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="story">
            <div className="story-copy">
              <span className="eyebrow">Who we are</span>
              <h2>A Lagos bakery built on celebration</h2>
              <p>
                Diva Cakes began with a simple idea: every milestone deserves a cake that tastes as
                good as it looks. What started as a small family kitchen is now one of Lagos&apos;s
                most trusted celebration bakeries.
              </p>
              <p>
                We sell celebration cakes, cupcakes, small chops, cake slices and loaf cakes. Our
                bakers start early each morning, and our decorators craft every design by hand,
                from a simple Minimalist Cake to a four-tier Luxurious Wedding Cake.
              </p>
              <p>
                We bake to order and deliver same-day from outlets across Lagos. That means your
                cake is never sitting on a shelf. It is made for your day, and it arrives fresh.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="/cakes" className="btn btn-primary">
                  Explore our cakes
                  <ArrowRightIcon />
                </Link>
                <a className="btn btn-wa" href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Order on WhatsApp
                </a>
              </div>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <div className="split-img" style={{ aspectRatio: "4 / 3.2" }}>
                <img src="https://divacakes.com.ng/cdn/shop/files/diva-home-banner-roses-desktop.jpg?v=1789052346&width=1600" alt="Diva Cakes celebration cake with red roses" />
              </div>
              <div className="stats">
                <div className="stat">
                  <strong>28</strong>
                  <span>Outlets across Nigeria</span>
                </div>
                <div className="stat">
                  <strong>Same-day</strong>
                  <span>Delivery across Lagos</span>
                </div>
                <div className="stat">
                  <strong>4</strong>
                  <span>Signature flavours</span>
                </div>
                <div className="stat">
                  <strong>24 hrs</strong>
                  <span>Pre-order for decorated cakes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <AboutValues />
        </div>
      </section>

      <section className="section section-cream" style={{ borderRadius: 0 }}>
        <div className="wrap">
          <OutletsSection />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <CtaBand
            title="Got a celebration coming up?"
            text="Tell us the date and occasion. We will help you choose the perfect cake."
          />
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";
import { ArrowRightIcon, CheckIcon, ClockIcon, TruckIcon, WhatsAppIcon } from "../Icons";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Lagos celebration cake bakery</span>
          <h1>
            The fastest cakes delivery in Lagos.
            <br />
            <em>Freshly baked with care.</em>
          </h1>
          <p className="hero-lead">
            Celebration cakes, cupcakes, loaf cakes and small chops, baked to order and delivered
            same-day from outlets across Lagos.
          </p>
          <div className="hero-ctas">
            <a
              className="btn btn-wa"
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
            <Link href="/cakes" className="btn btn-outline">
              Browse cakes
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="hero-points">
            <span>
              <TruckIcon /> Same-day delivery in Lagos
            </span>
            <span>
              <ClockIcon /> 24 hours notice for decorated cakes
            </span>
            <span>
              <CheckIcon /> 28 outlets
            </span>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-photo">
            <img src="https://www.codebuff.com/api/v1/generate-image/411346ef-ca86-4aea-8378-547333ba4686.jpg" alt="Blush two-tier celebration cake with gold leaf and roses" />
          </div>
          <Link href="/cakes/blush-cake" className="hero-cap">
            <div>
              <strong>Blush Cake</strong>
              <span>Six layers · gold leaf · roses</span>
            </div>
            <span className="price">₦346,254</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { SITE } from "@/lib/site";
import { MailIcon, MapPinIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="https://divacakes.com.ng/cdn/shop/files/diva-logo.png?v=1795451628&width=480" alt="Diva Cakes & Confections" />
            <p>{SITE.tagline}</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <Link href="/cakes">All cakes</Link>
            <Link href="/cakes?occasion=Wedding">Wedding cakes</Link>
            <Link href="/weddings">Weddings</Link>
            <Link href="/about">About & Outlets</Link>
            <Link href="/order">Order / Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <Link href="/cakes?type=Cupcakes">Cupcakes</Link>
            <Link href="/cakes?type=Cake+in+a+Can">Cake in a Can</Link>
            <Link href="/cakes?type=Loaf">Loaf cakes</Link>
            <Link href="/cakes?type=Tiered">Tiered cakes</Link>
            <Link href="/cakes/small-chops">Small chops</Link>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${SITE.email}`}>
              <MailIcon className="inline-ic" /> {SITE.email}
            </a>
            <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="inline-ic" /> {SITE.whatsappDisplay}
            </a>
            <p>
              <MapPinIcon className="inline-ic" /> Lagos, Nigeria
            </p>
            <p>Mon–Sat · 8am–6pm</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Diva Cakes. All rights reserved.</span>
          <span>
            Demo concept by{" "}
            <a href={SITE.studioUrl} target="_blank" rel="noopener noreferrer">
              {SITE.studioName}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

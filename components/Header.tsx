"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Cakes" },
  { href: "/weddings", label: "Weddings" },
  { href: "/about", label: "About & Outlets" },
  { href: "/order", label: "Order" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/diva-cakes";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <div className="announce">
        <strong>Same-day delivery across Lagos</strong> &nbsp;·&nbsp; 24 hours notice for
        decorated cakes
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label="Diva Cakes home" onClick={() => setOpen(false)}>
            <img src="https://divacakes.com.ng/cdn/shop/files/diva-logo.png?v=1795451628&width=480" alt="Diva Cakes & Confections" />
          </Link>
          <nav className="nav" aria-label="Main menu">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="btn btn-wa btn-sm header-cta"
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
            <button
              className="menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <div className={`mobile-menu${open ? " open" : ""}`}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={isActive(l.href) ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            className="btn btn-wa"
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Order on WhatsApp
          </a>
        </div>
      </header>
    </>
  );
}

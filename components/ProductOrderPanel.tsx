"use client";

import { useState } from "react";
import Link from "next/link";
import { formatNaira, type Product } from "@/lib/products";
import { waLink } from "@/lib/site";
import { HeartIcon, InfoIcon, WhatsAppIcon } from "./Icons";

export default function ProductOrderPanel({ product }: { product: Product }) {
  const hasVariants = !!product.variants && product.variants.length > 0;
  const [variantIdx, setVariantIdx] = useState(0);
  const [size, setSize] = useState(product.sizes[0] || "");
  const [flavour, setFlavour] = useState(product.flavours[0] || "");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");

  const variant = hasVariants ? product.variants![variantIdx] : null;
  const shownPrice = variant ? variant[1] : product.price;
  const canOrder = product.price !== null || hasVariants;
  const chosenSize = variant ? variant[0] : size;
  const chosenFlavour = variant ? "" : flavour;

  const orderHref = `/order?cake=${encodeURIComponent(product.slug)}&size=${encodeURIComponent(
    chosenSize
  )}&flavour=${encodeURIComponent(chosenFlavour)}&qty=${encodeURIComponent(quantity)}`;

  const waMessage = [
    `Hello Diva Cakes! I would like to order:`,
    `• Cake: ${product.name}${
      product.price === null ? " (price on request)" : ` (from ${formatNaira(product.price)})`
    }`,
    variant ? `• Option: ${variant[0]} — ${formatNaira(variant[1])}` : null,
    !variant && size ? `• Size: ${size}` : null,
    !variant && flavour ? `• Flavour: ${flavour}` : null,
    `• Quantity: ${quantity}`,
    message ? `• Message on cake: ${message}` : null,
    `Please confirm price and delivery for my date.`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="product-info">
      <div className="tags">
        {product.occasions.map((o) => (
          <span key={o} className="tag">
            {o}
          </span>
        ))}
        {product.types.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <h1>{product.name}</h1>
      <div className="product-price">
        {shownPrice === null ? (
          <>
            <small>Price &nbsp;</small>
            Price on request
          </>
        ) : (
          <>
            <small>{variant ? "Selected &nbsp;" : "Price from &nbsp;"}</small>
            {formatNaira(shownPrice)}
          </>
        )}
      </div>
      <p className="product-desc">{product.description}</p>

      <div className="opt-grid">
        {hasVariants ? (
          <div className="field">
            <label htmlFor="variant">Size &amp; flavour (store prices)</label>
            <select
              id="variant"
              value={variantIdx}
              onChange={(e) => setVariantIdx(Number(e.target.value))}
            >
              {product.variants!.map((v, i) => (
                <option key={v[0] + i} value={i}>
                  {v[0]} — {formatNaira(v[1])}
                </option>
              ))}
            </select>
            {product.price !== null ? (
              <span className="hint">
                Store price from {formatNaira(product.price)}. Other options are priced as shown.
              </span>
            ) : null}
          </div>
        ) : (
          <div className="field">
            {product.sizes.length > 0 ? (
              <>
                <label htmlFor="size">Size</label>
                <select id="size" value={size} onChange={(e) => setSize(e.target.value)}>
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </>
            ) : null}
          </div>
        )}
        <div className="opt-grid" style={{ gridTemplateColumns: "1fr 110px", gap: 12 }}>
          {!hasVariants && product.flavours.length > 0 ? (
            <div className="field">
              <label htmlFor="flavour">Flavour</label>
              <select id="flavour" value={flavour} onChange={(e) => setFlavour(e.target.value)}>
                {product.flavours.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          <div className="field">
            <label htmlFor="qty">Quantity</label>
            <input
              id="qty"
              type="number"
              min={1}
              max={50}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="cake-message">
            Message on cake <span className="hint">(optional)</span>
          </label>
          <input
            id="cake-message"
            type="text"
            placeholder="e.g. Happy Birthday Ada! "
            maxLength={60}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      <div className="product-actions">
        {canOrder ? (
          <Link href={orderHref} className="btn btn-primary">
            Order this cake
          </Link>
        ) : null}
        <a
          className="btn btn-wa"
          href={waLink(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Ask on WhatsApp
        </a>
      </div>

      <div className="product-meta">
        <div>
          <InfoIcon />
          <span>
            <strong>24 hours notice</strong> for all decorated cakes. Order before 4pm and we
            confirm delivery for your date.
          </span>
        </div>
        <div>
          <InfoIcon />
          <span>
            <strong>Same-day delivery in Lagos</strong> on selected items and ready cakes.
            Delivery fee depends on your area.
          </span>
        </div>
        <div>
          <HeartIcon />
          <span>
            {canOrder
              ? "Prices match the Diva Cakes online store. Final price depends on size and finishing. We confirm on WhatsApp before you pay."
              : "This item is not listed with a price online. Message us on WhatsApp for a quote."}
          </span>
        </div>
      </div>
    </div>
  );
}

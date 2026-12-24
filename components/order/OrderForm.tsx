"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/lib/products";
import { SITE, waLink } from "@/lib/site";
import { buildOrderMessage, mapExtraType, matchSize, type OrderState } from "@/lib/order";
import OrderFields from "./OrderFields";
import { WhatsAppIcon } from "../Icons";

const EXTRAS = [
  "cake-in-a-can",
  "cupcakes",
  "redvelvet-cupcakes",
  "cakes-slices-dessert",
  "cakes-slices-uniced",
  "muffins",
  "banana-loaves",
  "loaf-cakes",
  "cookies",
  "chin-chin",
  "bread",
  "cake-parfait",
  "small-chops",
];

export default function OrderForm() {
  const params = useSearchParams();
  const [form, setForm] = useState<OrderState>({
    name: "",
    phone: "",
    cakeType: "Celebration cake",
    cake: "",
    size: "",
    flavour: "Diva Premium",
    quantity: "1",
    date: "",
    area: "",
    message: "",
    notes: "",
  });
  const [sent, setSent] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const size = matchSize(params.get("size"));
    const flavour = params.get("flavour");
    const qty = params.get("qty");
    const product = PRODUCTS.find((p) => p.slug === params.get("cake"));
    if (product) {
      const isExtra = EXTRAS.includes(product.slug);
      setForm((f) => ({
        ...f,
        cake: product.name,
        cakeType: isExtra
          ? mapExtraType(product.slug)
          : product.occasions.includes("Wedding")
            ? "Wedding cake"
            : "Celebration cake",
        size: size || f.size,
        flavour: flavour || f.flavour,
        quantity: qty || f.quantity,
      }));
    } else {
      setForm((f) => ({
        ...f,
        size: size || f.size,
        flavour: flavour || f.flavour,
        quantity: qty || f.quantity,
      }));
    }
  }, [params]);

  const update = (key: keyof OrderState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please add your name so we know who we are baking for.");
      return;
    }
    if (!form.date) {
      setError("Please choose the date you need the cake.");
      return;
    }
    setError("");
    const url = waLink(buildOrderMessage(form));
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const subject = encodeURIComponent("Cake order — " + form.name);
  const body = encodeURIComponent(buildOrderMessage(form));

  return (
    <form className="form-card" onSubmit={submit}>
      <OrderFields form={form} update={update} />
      {error ? <p style={{ color: "#a33", fontSize: 14, marginTop: 12 }}>{error}</p> : null}
      {sent ? (
        <div className="success" style={{ marginTop: 16 }}>
          <strong>Your order details are ready.</strong>
          <span>
            WhatsApp should open in a new tab with your order. If it did not open,{" "}
            <a href={sent} target="_blank" rel="noopener noreferrer">
              tap here to send it on WhatsApp
            </a>
            .
          </span>
          <span>
            Prefer email?{" "}
            <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`}>
              Send the same details to {SITE.email}
            </a>
          </span>
        </div>
      ) : null}
      <div className="form-foot">
        <span className="form-note">
          We reply on WhatsApp with price, delivery fee and payment details.
        </span>
        <button type="submit" className="btn btn-wa">
          <WhatsAppIcon />
          Send order on WhatsApp
        </button>
      </div>
    </form>
  );
}

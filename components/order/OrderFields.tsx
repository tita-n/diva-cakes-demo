"use client";

import { PRODUCTS, FLAVOURS } from "@/lib/products";
import { CAKE_TYPES, SIZES, type OrderState } from "@/lib/order";

export default function OrderFields({
  form,
  update,
}: {
  form: OrderState;
  update: (key: keyof OrderState, value: string) => void;
}) {
  return (
    <div className="form-grid">
      <div className="field">
        <label htmlFor="name">Your name *</label>
        <input
          id="name"
          required
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="e.g. Adaeze Okafor"
        />
      </div>
      <div className="field">
        <label htmlFor="phone">
          Phone number <span className="hint">(optional)</span>
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="e.g. 0801 234 5678"
        />
      </div>
      <div className="field">
        <label htmlFor="cakeType">Cake type *</label>
        <select id="cakeType" value={form.cakeType} onChange={(e) => update("cakeType", e.target.value)}>
          {CAKE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cake">
          Cake or theme <span className="hint">(optional)</span>
        </label>
        <input
          id="cake"
          list="cake-list"
          value={form.cake}
          onChange={(e) => update("cake", e.target.value)}
          placeholder="e.g. Blush Cake, Spiderman theme"
        />
        <datalist id="cake-list">
          {PRODUCTS.map((p) => (
            <option key={p.slug} value={p.name} />
          ))}
        </datalist>
      </div>
      <div className="field">
        <label htmlFor="size">Size</label>
        <select id="size" value={form.size} onChange={(e) => update("size", e.target.value)}>
          <option value="">Select a size</option>
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="flavour">Flavour</label>
        <select id="flavour" value={form.flavour} onChange={(e) => update("flavour", e.target.value)}>
          {FLAVOURS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
          <option value="No preference / unsure">No preference / unsure</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="quantity">Quantity</label>
        <input
          id="quantity"
          type="number"
          min={1}
          max={200}
          value={form.quantity}
          onChange={(e) => update("quantity", e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="date">Date needed *</label>
        <input
          id="date"
          type="date"
          required
          value={form.date}
          onChange={(e) => update("date", e.target.value)}
        />
        <span className="hint">Decorated cakes need 24 hours pre-order.</span>
      </div>
      <div className="field">
        <label htmlFor="area">
          Delivery area in Lagos <span className="hint">(or pickup outlet)</span>
        </label>
        <input
          id="area"
          value={form.area}
          onChange={(e) => update("area", e.target.value)}
          placeholder="e.g. Lekki Phase 1, Yaba, Ikeja"
        />
      </div>
      <div className="field">
        <label htmlFor="message">
          Message on the cake <span className="hint">(optional)</span>
        </label>
        <input
          id="message"
          value={form.message}
          maxLength={80}
          onChange={(e) => update("message", e.target.value)}
          placeholder="e.g. Happy 30th, Tola!"
        />
      </div>
      <div className="field full">
        <label htmlFor="notes">
          Anything else? <span className="hint">(colours, theme, topper, reference photo)</span>
        </label>
        <textarea
          id="notes"
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Tell us about the colours, theme or any special requests."
        />
      </div>
    </div>
  );
}

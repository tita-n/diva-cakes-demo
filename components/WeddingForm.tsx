"use client";

import { useState } from "react";
import { SITE, waLink } from "@/lib/site";
import WeddingFields, { type WeddingState } from "./WeddingFields";
import { WhatsAppIcon } from "./Icons";

export default function WeddingForm() {
  const [form, setForm] = useState<WeddingState>({
    names: "",
    phone: "",
    date: "",
    venue: "",
    guests: "",
    tiers: "Not sure yet",
    budget: "",
    notes: "",
  });
  const [sent, setSent] = useState<string | null>(null);
  const [error, setError] = useState("");

  const update = (key: keyof WeddingState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const buildMessage = () =>
    [
      "Hello Diva Cakes! We would like to enquire about a wedding cake.",
      "",
      `Names: ${form.names}`,
      form.phone ? `Phone: ${form.phone}` : null,
      form.date ? `Wedding date: ${form.date}` : null,
      form.venue ? `Venue: ${form.venue}` : null,
      form.guests ? `Guests: ${form.guests}` : null,
      `Tiers: ${form.tiers}`,
      form.budget ? `Budget: ${form.budget}` : null,
      form.notes ? `Design notes: ${form.notes}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.names.trim()) {
      setError("Please tell us your names.");
      return;
    }
    if (!form.date) {
      setError("Please choose your wedding date.");
      return;
    }
    setError("");
    const url = waLink(buildMessage());
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const subject = encodeURIComponent("Wedding cake enquiry — " + form.names);
  const body = encodeURIComponent(buildMessage());

  return (
    <form className="form-card" onSubmit={submit} id="enquiry">
      <WeddingFields form={form} update={update} />
      {error ? <p style={{ color: "#a33", fontSize: 14, marginTop: 12 }}>{error}</p> : null}
      {sent ? (
        <div className="success" style={{ marginTop: 16 }}>
          <strong>Your enquiry is ready to send.</strong>
          <span>
            WhatsApp should open in a new tab. If not,{" "}
            <a href={sent} target="_blank" rel="noopener noreferrer">
              tap here to send your enquiry
            </a>
            .
          </span>
          <span>
            Or email us at <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`}>{SITE.email}</a>.
          </span>
        </div>
      ) : null}
      <div className="form-foot">
        <span className="form-note">
          We reply within one working day. Wedding cakes need at least one week pre-order.
        </span>
        <button type="submit" className="btn btn-wa">
          <WhatsAppIcon />
          Send wedding enquiry
        </button>
      </div>
    </form>
  );
}

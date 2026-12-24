import { InfoIcon } from "../Icons";

const STEPS = [
  { no: "1", t: "Pick your cake", d: "Browse the collection or send us your idea, theme and colours on WhatsApp." },
  { no: "2", t: "Confirm details", d: "We agree size, flavour, message and delivery time, then send payment details." },
  { no: "3", t: "We bake & deliver", d: "Your cake is baked fresh and delivered same-day across Lagos." },
];

export default function HowItWorks() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">How it works</span>
          <h2>Order in three simple steps</h2>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div key={s.no} className="step">
              <div className="step-no">{s.no}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
        <div className="notice" style={{ marginTop: 20 }}>
          <InfoIcon />
          <span>
            <strong>Please plan ahead:</strong> decorated cakes need 24 hours pre-order. For
            same-day orders, call or message us early and we will check what is possible.
          </span>
        </div>
      </div>
    </section>
  );
}

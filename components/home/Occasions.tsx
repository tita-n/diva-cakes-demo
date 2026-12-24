import Link from "next/link";
import { BuildingIcon, CakeIcon, HeartIcon, RingsIcon, SparkleIcon, StarIcon } from "../Icons";

const ITEMS = [
  { label: "Birthdays", note: "Kids & adults", href: "/cakes?occasion=Birthday", icon: <CakeIcon /> },
  { label: "Weddings", note: "White & traditional", href: "/cakes?occasion=Wedding", icon: <RingsIcon /> },
  { label: "Kids", note: "Themed & playful", href: "/cakes?occasion=Kids", icon: <StarIcon /> },
  { label: "Anniversaries", note: "Love & milestones", href: "/cakes?occasion=Anniversary", icon: <HeartIcon /> },
  { label: "Dedications", note: "Baptism & naming", href: "/cakes?occasion=Dedication", icon: <SparkleIcon /> },
  { label: "Corporate", note: "Branded & bulk", href: "/cakes?occasion=Corporate", icon: <BuildingIcon /> },
];

export default function Occasions() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Made for your moment</span>
          <h2>Order for any occasion</h2>
          <p>Pick the occasion and we will help you choose the right cake, size and flavour.</p>
        </div>
        <div className="occasions">
          {ITEMS.map((o) => (
            <Link key={o.label} href={o.href} className="occasion">
              <span className="occasion-ic">{o.icon}</span>
              <span>
                <strong>{o.label}</strong>
                <span>{o.note}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

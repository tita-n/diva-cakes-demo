import { CheckIcon, RingsIcon, SparkleIcon } from "./Icons";

const VALUES = [
  {
    icon: <RingsIcon />,
    t: "Designed for you",
    d: "Share your colours, flowers and dress details. We sketch a tier and floral plan that matches your styling.",
  },
  {
    icon: <SparkleIcon />,
    t: "Tasting & flavours",
    d: "Diva Premium, Red Velvet, Double Delight and Strawberry. Mix flavours across tiers for your guests.",
  },
  {
    icon: <CheckIcon />,
    t: "Delivery & setup",
    d: "We deliver, stack and finish the cake at your venue, then cut with your caterers.",
  },
];

export default function WeddingValues() {
  return (
    <div className="values">
      {VALUES.map((v) => (
        <div key={v.t} className="value">
          <div className="value-ic">{v.icon}</div>
          <h3>{v.t}</h3>
          <p>{v.d}</p>
        </div>
      ))}
    </div>
  );
}

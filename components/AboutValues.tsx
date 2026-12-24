import { CakeIcon, HeartIcon, TruckIcon } from "./Icons";

const VALUES = [
  { icon: <CakeIcon />, t: "Baked to order", d: "We bake after you order so every bite is fresh. No day-old cakes, ever." },
  { icon: <HeartIcon />, t: "Made with care", d: "Our decorators listen to your idea and treat your celebration like their own." },
  { icon: <TruckIcon />, t: "Fast Lagos delivery", d: "Outlets on the mainland and island mean we reach you quickly, same day." },
];

export default function AboutValues() {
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

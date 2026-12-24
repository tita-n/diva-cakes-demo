import { OUTLETS, type Outlet } from "@/lib/outlets";
import { ClockIcon, MapPinIcon } from "./Icons";

function OutletList({ items }: { items: Outlet[] }) {
  return (
    <div className="outlet-grid">
      {items.map((o) => (
        <div key={o.name} className="outlet">
          <div className="outlet-top">
            <strong>Diva Cakes {o.name}</strong>
            <span className="outlet-hours">{o.hours}</span>
          </div>
          <span className="outlet-addr">{o.street}</span>
        </div>
      ))}
    </div>
  );
}

function Group({ title, items }: { title: string; items: Outlet[] }) {
  return (
    <>
      <div className="outlets-head">
        <h3>
          <MapPinIcon className="inline-ic" /> {title}
        </h3>
        <span>{items.length} outlets</span>
      </div>
      <OutletList items={items} />
    </>
  );
}

export default function OutletsSection() {
  const mainland = OUTLETS.filter((o) => o.region === "Lagos Mainland");
  const island = OUTLETS.filter((o) => o.region === "Lagos Island");
  const outside = OUTLETS.filter((o) => o.region === "Outside Lagos");
  return (
    <>
      <div className="section-head">
        <span className="eyebrow">Find us</span>
        <h2>Our outlets & hours</h2>
        <p>Pick up from any outlet, or ask for delivery. All outlets open Monday to Saturday.</p>
      </div>
      <div className="notice" style={{ marginBottom: 8 }}>
        <ClockIcon />
        <span>
          <strong>Opening hours:</strong> most outlets open Mon–Sat, 8am–6pm. Ogudu stays open
          until 8pm. Same-day orders are best placed before 4pm.
        </span>
      </div>
      <Group title="Lagos Mainland" items={mainland} />
      <Group title="Lagos Island" items={island} />
      <Group title="Outside Lagos" items={outside} />
    </>
  );
}

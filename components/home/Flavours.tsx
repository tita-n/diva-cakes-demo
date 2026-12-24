const FLAVOURS = [
  { n: "01", t: "Diva Premium", d: "Our signature moist vanilla sponge with silky buttercream." },
  { n: "02", t: "Red Velvet", d: "Deep red cocoa sponge with cream cheese frosting." },
  { n: "03", t: "Double Delight", d: "Chocolate and vanilla sponge layered together." },
  { n: "04", t: "Strawberry", d: "Soft strawberry sponge with strawberry buttercream." },
];

export default function Flavours() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="flavours">
          <span className="eyebrow">Our flavours</span>
          <h2>Choose your favourite sponge</h2>
          <p>
            Every celebration cake comes in our four house flavours. Mix them across tiers if you
            cannot decide.
          </p>
          <div className="flavour-grid">
            {FLAVOURS.map((f) => (
              <div key={f.n} className="flavour">
                <span className="flavour-num">{f.n}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

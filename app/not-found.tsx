import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ textAlign: "center", maxWidth: 560 }}>
        <span className="eyebrow">Page not found</span>
        <h1 style={{ fontSize: "clamp(34px, 8vw, 54px)", margin: "12px 0" }}>
          This cake is not on the shelf
        </h1>
        <p style={{ color: "var(--muted)", marginBottom: 22 }}>
          The page you are looking for may have moved. Browse our cakes or head back home.
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/cakes" className="btn btn-primary">
            Browse cakes
          </Link>
          <Link href="/" className="btn btn-outline">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}

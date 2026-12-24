import Link from "next/link";
import { ArrowRightIcon } from "../Icons";

export default function AboutTeaser() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="split">
          <div className="split-img">
            <img src="https://divacakes.com.ng/cdn/shop/files/woo-24196-0.jpg?v=1794864383&width=1200" alt="White rose tiered wedding cake" loading="lazy" />
          </div>
          <div className="split-copy">
            <span className="eyebrow">About Diva Cakes</span>
            <h2>Baked with care in Lagos since day one</h2>
            <p>
              Diva Cakes started as a small family kitchen and grew into one of Lagos&apos;s most
              loved cake bakeries, with outlets across the mainland and island. Our decorators turn
              your idea into a cake that looks as good as it tastes.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link href="/about" className="btn btn-primary">
                Our story & outlets
                <ArrowRightIcon />
              </Link>
              <Link href="/weddings" className="btn btn-outline">
                Wedding cakes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

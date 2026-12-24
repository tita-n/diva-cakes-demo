import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "../Icons";

export default function BakedToOrder() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="split">
          <div className="split-img">
            <img src="https://divacakes.com.ng/cdn/shop/files/Freshly_Baked_Diva_Cakes_Loaf.png?v=1793986583&width=1200" alt="Freshly baked Diva Cakes loaf cake" loading="lazy" />
          </div>
          <div className="split-copy">
            <span className="eyebrow">Baked to order</span>
            <h2>Fresh from our ovens to your door</h2>
            <p>
              Every cake is baked after you order, never sitting on a shelf. Decorated cakes need
              24 hours pre-order so our decorators can give your design full attention.
            </p>
            <ul className="checklist">
              <li>
                <CheckIcon />
                <span>
                  <strong>Same-day delivery in Lagos</strong> from our mainland and island outlets.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <strong>24 hours pre-order</strong> for all decorated cakes and custom designs.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <strong>Four signature flavours:</strong> Diva Premium, Red Velvet, Double Delight
                  and Strawberry.
                </span>
              </li>
              <li>
                <CheckIcon />
                <span>
                  <strong>Pickup or delivery</strong> across Lagos, plus Portharcourt, Uyo and
                  Magboro outlets.
                </span>
              </li>
            </ul>
            <Link href="/order" className="btn btn-primary">
              Place an order
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

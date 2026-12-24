import Link from "next/link";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";
import { CheckIcon, InfoIcon, MailIcon, WhatsAppIcon } from "./Icons";

export default function WeddingAside() {
  return (
    <aside className="order-side">
      <div className="info-card">
        <h3>What happens next</h3>
        <ul>
          <li>
            <CheckIcon />
            <span>We reply within one working day with a quote and design ideas.</span>
          </li>
          <li>
            <CheckIcon />
            <span>We confirm your date, tier count and flavours.</span>
          </li>
          <li>
            <CheckIcon />
            <span>A 50% deposit secures your date. Final payment is due before delivery.</span>
          </li>
          <li>
            <CheckIcon />
            <span>We deliver and set up on the morning of your wedding.</span>
          </li>
        </ul>
      </div>
      <div className="info-card">
        <h3>Prefer to talk?</h3>
        <ul>
          <li>
            <WhatsAppIcon />
            <span>
              WhatsApp:{" "}
              <a href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">
                Message the wedding team
              </a>
            </span>
          </li>
          <li>
            <MailIcon />
            <span>
              Email: <a href="mailto:info@divacakes.com.ng">info@divacakes.com.ng</a>
            </span>
          </li>
          <li>
            <InfoIcon />
            <span>Head office: 63A Opebi Road, Ikeja, Lagos. Mon–Sat, 8am–6pm.</span>
          </li>
        </ul>
      </div>
      <Link href="/cakes?occasion=Wedding" className="btn btn-primary">
        See all wedding cakes
      </Link>
    </aside>
  );
}

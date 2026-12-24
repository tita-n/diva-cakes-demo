import Link from "next/link";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";
import { GiftIcon, WhatsAppIcon } from "./Icons";

export default function CtaBand({
  title,
  text,
  showFormLink = true,
}: {
  title: string;
  text: string;
  showFormLink?: boolean;
}) {
  return (
    <div className="cta-band">
      <div className="cta-band-copy">
        <span className="eyebrow" style={{ color: "#f0cdb9" }}>
          Ready when you are
        </span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="btn-row">
        <a className="btn btn-wa" href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Order on WhatsApp
        </a>
        {showFormLink ? (
          <Link href="/order" className="btn btn-light">
            <GiftIcon />
            Use the order form
          </Link>
        ) : null}
      </div>
    </div>
  );
}

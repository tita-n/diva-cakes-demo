import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={waLink(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
    >
      <WhatsAppIcon />
      Order on WhatsApp
    </a>
  );
}

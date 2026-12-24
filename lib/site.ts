export const SITE = {
  name: "Diva Cakes",
  tagline: "Fastest Cakes Delivery in Lagos | Freshly Baked with Care for you",
  email: "info@divacakes.com.ng",
  // Placeholder number for the demo. Replace with the real WhatsApp line before launch.
  whatsappNumber: "2348000000000",
  whatsappDisplay: "+234 800 000 0000",
  studioName: "Vertex Studio",
  studioUrl: "https://vertex-liard-three.vercel.app",
};

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Hello Diva Cakes! I would like to place an order. Please share details.";

export function naira(value: number) {
  return `\u20A6${value.toLocaleString("en-NG")}`;
}

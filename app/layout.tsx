import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./styles/base.css";
import "./styles/home.css";
import "./styles/cards.css";
import "./styles/sections.css";
import "./styles/catalog.css";
import "./styles/forms.css";
import "./styles/editorial.css";
import "./styles/chrome.css";
import "./styles/responsive.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Diva Cakes | Fastest Cakes Delivery in Lagos",
    template: "%s | Diva Cakes",
  },
  description:
    "Diva Cakes bakes celebration cakes, cupcakes and small chops fresh to order, with same-day delivery across Lagos. Order on WhatsApp.",
  icons: {
    icon: "https://divacakes.com.ng/cdn/shop/files/diva-logo.png?v=1795451628&width=96",
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1f35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

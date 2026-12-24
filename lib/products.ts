import type { Product } from "./types";
import { cakeGroup1 } from "./cakes-1";
import { cakeGroup2 } from "./cakes-2";
import { cakeGroup3 } from "./cakes-3";
import { cakeGroup4 } from "./cakes-4";
import { cakeGroup5 } from "./cakes-5";
import { cakeGroup6 } from "./cakes-6";
import { cakeGroup7 } from "./cakes-7";
import { cakeGroup8 } from "./cakes-8";
import { cakeGroup9 } from "./cakes-9";
import { cakeGroup10 } from "./cakes-10";
import { cakeGroup11 } from "./cakes-11";
import { cakeGroup12 } from "./cakes-12";

export * from "./types";

export const PRODUCTS: Product[] = [
  ...cakeGroup1,
  ...cakeGroup2,
  ...cakeGroup3,
  ...cakeGroup4,
  ...cakeGroup5,
  ...cakeGroup6,
  ...cakeGroup7,
  ...cakeGroup8,
  ...cakeGroup9,
  ...cakeGroup10,
  ...cakeGroup11,
  ...cakeGroup12,
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatNaira(value: number | null) {
  if (value === null) return "Price on request";
  const whole = Number.isInteger(value);
  return `\u20A6${value.toLocaleString("en-NG", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  })}`;
}

export function priceLabel(p: Product) {
  return p.price === null ? "Price on request" : `From ${formatNaira(p.price)}`;
}

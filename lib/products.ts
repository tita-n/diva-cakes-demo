import type { Product } from "./types";
import { cakeGroup1 } from "./cakes-1";
import { cakeGroup2 } from "./cakes-2";
import { cakeGroup3 } from "./cakes-3";
import { cakeGroup4 } from "./cakes-4";
import { cakeGroup5 } from "./cakes-5";
import { cakeGroup6 } from "./cakes-6";

export * from "./types";

export const PRODUCTS: Product[] = [
  ...cakeGroup1,
  ...cakeGroup2,
  ...cakeGroup3,
  ...cakeGroup4,
  ...cakeGroup5,
  ...cakeGroup6,
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function priceLabel(p: Product) {
  return `From \u20A6${p.price.toLocaleString("en-NG")}`;
}

export function formatNaira(value: number) {
  return `\u20A6${value.toLocaleString("en-NG")}`;
}

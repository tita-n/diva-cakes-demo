export const OCCASIONS = [
  "Birthday",
  "Wedding",
  "Kids",
  "Anniversary",
  "Dedication",
  "Corporate",
] as const;

export const TYPES = [
  "Buttercream",
  "Fondant",
  "Tiered",
  "Cupcakes",
  "Loaf",
  "Cake in a Can",
] as const;

export type Occasion = (typeof OCCASIONS)[number];
export type CakeType = (typeof TYPES)[number];

export const FLAVOURS = [
  "Diva Premium",
  "Red Velvet",
  "Double Delight",
  "Strawberry",
] as const;

export type Flavour = (typeof FLAVOURS)[number];

export type Variant = [name: string, price: number];

export type Product = {
  slug: string;
  name: string;
  price: number | null;
  priceNote?: string;
  variants?: Variant[];
  occasions: Occasion[];
  types: CakeType[];
  image: string;
  blurb: string;
  description: string;
  sizes: string[];
  flavours: string[];
  badge?: string;
  bestSeller?: boolean;
};

export const CAKE_SIZES = [
  '6" — serves 4–8',
  '8" — serves 8–15',
  '10" — serves 15–25',
  '12" — serves 25–40',
];

export const TIERED_SIZES = [
  "2 tiers — serves 20–30",
  "3 tiers — serves 40–60",
  "4 tiers — serves 70–100",
];

export const standardFlavours: string[] = [...FLAVOURS];

export const CAKE_TYPES = [
  "Celebration cake",
  "Wedding cake",
  "Cupcakes",
  "Cake in a Can",
  "Cake Slices",
  "Muffins",
  "Banana Loaves",
  "Small Chops",
  "Other / Custom design",
];

export const SIZES = [
  '6" — serves 4–8',
  '8" — serves 8–15',
  '10" — serves 15–25',
  '12" — serves 25–40',
  "2 tiers",
  "3 tiers",
  "4 tiers",
  "Box of 6",
  "Box of 12",
  "Other (I will explain)",
];

export type OrderState = {
  name: string;
  phone: string;
  cakeType: string;
  cake: string;
  size: string;
  flavour: string;
  quantity: string;
  date: string;
  area: string;
  message: string;
  notes: string;
};

export function mapExtraType(slug: string) {
  switch (slug) {
    case "cupcakes":
      return "Cupcakes";
    case "cake-in-a-can":
      return "Cake in a Can";
    case "cakes-slices-dessert":
    case "cakes-slices-uniced":
      return "Cake Slices";
    case "redvelvet-cupcakes":
      return "Cupcakes";
    case "loaf-cakes":
      return "Loaf Cakes";
    case "muffins":
      return "Muffins";
    case "banana-loaves":
      return "Banana Loaves";
    case "small-chops":
      return "Small Chops";
    case "cookies":
      return "Cookies";
    case "chin-chin":
      return "Chin Chin";
    case "bread":
      return "Bread";
    case "cake-parfait":
      return "Cake Parfait";
    default:
      return "Celebration cake";
  }
}

export function matchSize(size: string | null) {
  if (!size) return "";
  return (
    SIZES.find((s) => s === size) ||
    SIZES.find((s) => size.startsWith(s)) ||
    SIZES.find((s) => s.startsWith(size)) ||
    ""
  );
}

export function buildOrderMessage(form: OrderState) {
  return [
    "Hello Diva Cakes! I would like to place an order.",
    "",
    `Name: ${form.name}`,
    form.phone ? `Phone: ${form.phone}` : null,
    `Cake type: ${form.cakeType}`,
    form.cake ? `Cake / theme: ${form.cake}` : null,
    form.size ? `Size: ${form.size}` : null,
    `Flavour: ${form.flavour}`,
    `Quantity: ${form.quantity}`,
    form.date ? `Date needed: ${form.date}` : null,
    form.area ? `Delivery area: ${form.area}` : null,
    form.message ? `Message on cake: ${form.message}` : null,
    form.notes ? `Notes: ${form.notes}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

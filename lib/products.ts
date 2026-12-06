// All product data lives here. Placeholders until the client sends real details.
export type Product = {
  id: string;
  name: string;
  variety: string;
  notes: string;
  acidity: number; // 1–5
  body: number; // 1–5
  sweetness: number; // 1–5
  sizes: { label: string; price: number }[]; // price in INR
  grinds: string[];
  image?: string; // real pack photo (cut-out). If unset, the SVG placeholder is used.
  accent: string; // hero background colour
};

const grinds = ["Whole bean", "Filter", "Espresso", "French press"];

export const products: Product[] = [
  {
    id: "chandragiri",
    name: "Chandragiri",
    variety: "Arabica",
    notes: "Warm amber sweetness, caramel, soft citrus.",
    acidity: 4, body: 3, sweetness: 4,
    sizes: [{ label: "250g", price: 450 }, { label: "500g", price: 850 }, { label: "1kg", price: 1650 }],
    grinds,
    accent: "#B8741A",
  },
  {
    id: "hemavathi",
    name: "Hemavathi",
    variety: "Arabica",
    notes: "Balanced and smooth, toasted nuts, brown sugar.",
    acidity: 3, body: 4, sweetness: 3,
    sizes: [{ label: "250g", price: 430 }, { label: "500g", price: 820 }, { label: "1kg", price: 1600 }],
    grinds,
    accent: "#8A5A2B",
  },
  {
    id: "cxr-robusta",
    name: "C×R Robusta",
    variety: "Robusta",
    notes: "Deep cocoa, full body, low acidity.",
    acidity: 2, body: 5, sweetness: 2,
    sizes: [{ label: "250g", price: 350 }, { label: "500g", price: 650 }, { label: "1kg", price: 1250 }],
    grinds,
    accent: "#3B2418",
  },
  {
    id: "estate-blend",
    name: "Estate Blend",
    variety: "Arabica + Robusta",
    notes: "Rounded and bold, chocolate finish, ideal for milk coffee.",
    acidity: 3, body: 4, sweetness: 3,
    sizes: [{ label: "250g", price: 390 }, { label: "500g", price: 740 }, { label: "1kg", price: 1450 }],
    grinds,
    accent: "#5A3A22",
  },
];

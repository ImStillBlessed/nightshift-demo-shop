// The shop's product catalog. A real shop would read this from a database.
export const PRODUCTS = [
  { id: "p-100", name: "Espresso machine", priceCents: 24900, category: "kitchen", stock: 4 },
  { id: "p-101", name: "Burr grinder", priceCents: 12900, category: "kitchen", stock: 0 },
  { id: "p-102", name: "Milk jug", priceCents: 1900, category: "accessories", stock: 31 },
  { id: "p-103", name: "Tamper", priceCents: 2900, category: "accessories", stock: 12 },
  { id: "p-104", name: "Beans, 1 kg", priceCents: 3200, category: "coffee", stock: 58 }
];

export function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

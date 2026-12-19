import { PRODUCTS } from "../../lib/catalog.mjs";

export default function Admin() {
  const lowStock = PRODUCTS.filter((product) => product.stock < 5);
  return (
    <main>
      <h1>Admin</h1>
      <h2>Low stock</h2>
      <ul>
        {lowStock.map((product) => (
          <li key={product.id}>
            {product.name}: {product.stock}
          </li>
        ))}
      </ul>
    </main>
  );
}

import clsx from "clsx";
import { PRODUCTS } from "../lib/catalog.mjs";
import { formatPrice } from "../lib/cart.mjs";

export default function Home() {
  return (
    <main>
      <h1>Night Shift Demo Shop</h1>
      <p>Coffee gear, patched while you sleep.</p>
      <section className="grid">
        {PRODUCTS.map((product) => (
          <article key={product.id} className="card">
            <h2>{product.name}</h2>
            <p>{formatPrice(product.priceCents)}</p>
            <p className={clsx({ out: product.stock === 0 })}>
              {product.stock === 0 ? "Out of stock" : `${product.stock} in stock`}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

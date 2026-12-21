import { PlusIcon } from "./icons";

const products = [
  { id: "ethiopia", name: "Ethiopia Yirgacheffe", price: "€12", image: "/ethiopia.svg" },
  { id: "colombia", name: "Colombia Huila", price: "€11", image: "/colombia.svg" },
];

export default function Products() {
  return (
    <section className="products">
      {products.map((product) => (
        <article key={product.id}>
          <img src={product.image} width="200" height="200" alt={product.name} />
          <h2>{product.name}</h2>
          <p>{product.price}</p>
          <button type="button" aria-label={`Add ${product.name} to cart`}>
            <PlusIcon />
          </button>
        </article>
      ))}
    </section>
  );
}

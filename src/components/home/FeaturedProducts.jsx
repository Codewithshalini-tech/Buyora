import ProductCard from "../products/ProductCard";

const products = [
  {
    id: 1,
    title: "Sneakers",
    price: 120,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 2,
    title: "Headphones",
    price: 90,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="px-8 py-20">
      
      <h2 className="text-4xl font-bold mb-10 text-blue-600">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
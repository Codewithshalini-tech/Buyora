"use client";

import { useEffect, useState } from "react";
import { getAllProducts } from "../../lib/db"; 
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getAllProducts();
      setProducts(data);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="w-full flex justify-center py-10">
        <p className="text-lg font-medium text-gray-500 animate-pulse">
          Loading amazing products...
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full text-center py-10">
        <p className="text-lg text-gray-500">No products found in the store.</p>
      </div>
    );
  }

  return (
    // Responsive grid auto-fit ke sath
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
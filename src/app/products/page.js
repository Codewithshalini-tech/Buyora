import FeaturedProducts from "@/components/home/FeaturedProducts"; // Aapka featured component
import ProductList from "@/components/Products/ProductList";

export default function ProductsPage() {
  return (
    <main className="w-full min-h-screen bg-gray-50 py-12 px-5">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* SECTION 1: Featured Products (Pehle dikhega) */}
        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-950 tracking-tight">
              🔥 Hot & Featured
            </h2>
            <p className="text-gray-500 text-sm">Best sellers handpicked for you.</p>
          </div>
          {/* Aapka featured products component */}
          <FeaturedProducts /> 
        </section>

        <hr className="border-gray-200" />

        {/* SECTION 2: All Products */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-950 tracking-tight">
              All Collections
            </h2>
            <p className="text-gray-500 text-sm">Explore our entire catalogue.</p>
          </div>
          {/* Aapka saara list loading state ke sath */}
          <ProductList />
        </section>

      </div>
    </main>
  );
}
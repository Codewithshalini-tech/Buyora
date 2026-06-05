import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="border border-gray-200 p-4 rounded-2xl shadow-sm bg-white hover:shadow-lg transition-all duration-300 group flex flex-col justify-between">
      <div>
        {/* Image Section */}
        <div className="aspect-square w-full overflow-hidden rounded-xl bg-gray-100">
          <img 
            // Agar image field alag ho (like imageUrl), toh yahan update kar lena
            src={product.image || "https://via.placeholder.com/300?text=No+Image"} 
            alt={product.name || "Product"} 
            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content Section */}
        <div className="mt-4">
          <h3 className="text-base text-gray-800 font-bold truncate">
            {product.name || "Unnamed Product"}
          </h3>
          
          <p className="text-xl font-extrabold text-blue-600 mt-1">
            ₹{product.price || "0"}
          </p>
        </div>
      </div>

      <Link href={`/product/${product.id}`}>
        <button className="mt-4 w-full bg-black text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-zinc-800 transition shadow-md active:scale-95">
          View Details
        </button>
      </Link>
    </div>
  );
}
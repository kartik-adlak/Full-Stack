
import { ShoppingCart, Heart, Star } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-contain p-4"
      />

      <div className="p-4">

        <h2 className="text-lg font-bold">
          {product.name}
        </h2>

        <p className="text-gray-500">
          {product.category}
        </p>

        <div className="flex items-center gap-1 mt-2 text-yellow-500">
          <Star size={18} fill="currentColor" />
          <span>{product.rating}</span>
        </div>

        <h3 className="text-xl font-bold text-blue-600 mt-3">
          ₹{product.price}
        </h3>

        <div className="flex gap-2 mt-4">

          <button 
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                 onClick={() => console.log("Product Added to Cart:", product.name)}
          >
            <ShoppingCart size={18} className="inline mr-2" />
            Add to Cart
          </button>

          <button className="border p-2 rounded-lg">
            <Heart />
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;


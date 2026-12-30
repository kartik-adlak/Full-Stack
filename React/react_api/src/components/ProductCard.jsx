
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border p-4 hover:shadow-xl transition duration-300">

      {/* Product Image */}
      <div className="h-52 bg-gray-50 rounded-lg flex justify-center items-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-44 w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="mt-4">

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            {product.category}
          </p>

          <FaHeart className="text-gray-400 cursor-pointer hover:text-red-500" />
        </div>

        <h2 className="text-lg font-semibold mt-2 line-clamp-1">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <FaStar className="text-yellow-400" />

          <span>{product.rating?.rate}</span>

          <span className="text-gray-400 text-sm">
            ({product.rating?.count} reviews)
          </span>
        </div>

        {/* Price and Button */}
        <div className="flex justify-between items-center mt-4">

          <h3 className="text-xl font-bold text-green-600">
            ${product.price}
          </h3>

          <button className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 flex items-center gap-2">
            <FaShoppingCart />
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;

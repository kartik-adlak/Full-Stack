
import { Heart, ShoppingCart, Star } from "lucide-react";

function ProductCard({ product, onAddToCart, onWishlist }) {
  return (
    <article className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="product-tag">{product.tag}</span>

        <button
          className="wishlist-button"
          onClick={() => onWishlist(product)}
          aria-label="Add to wishlist"
        >
          <Heart size={19} />
        </button>
      </div>

      <div className="product-info">

        <p className="product-category">{product.category}</p>

        <h3>{product.name}</h3>

        <div className="rating">
          <Star size={16} fill="currentColor" />
          <span>{product.rating}</span>
        </div>

        <div className="price-row">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
        </div>

        <button
          className="add-cart-button"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={18} />
          ADD TO CART
        </button>

      </div>
    </article>
  );
}

export default ProductCard;

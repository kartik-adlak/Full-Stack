
import { useMemo, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

import { products } from "./data/products";

import { CheckCircle, ShoppingBag } from "lucide-react";

function App() {

  // Cart aur Wishlist ki state
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Search aur Category ki state
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Available categories
  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Watches",
    "Accessories"
  ];

  // Add product to cart
  function addToCart(product) {
    setCart((previousCart) => [...previousCart, product]);

    console.log("Added to Cart:", product.name);
  }

  // Add or remove product from wishlist
  function toggleWishlist(product) {
    setWishlist((previousWishlist) => {

      const alreadyExists = previousWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        console.log("Removed from Wishlist:", product.name);

        return previousWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      console.log("Added to Wishlist:", product.name);

      return [...previousWishlist, product];
    });
  }

  // Search aur Category Filtering
  const filteredProducts = useMemo(() => {

    return products.filter((product) => {

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      return matchesSearch && matchesCategory;

    });

  }, [search, activeCategory]);

  return (
    <>
      {/* Header */}
      <Header
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        search={search}
        setSearch={setSearch}
      />

      <main>

        {/* Hero Section */}
        <Hero />

        {/* Product Collection */}
        <section className="collection-section" id="products">

          <div className="section-heading">
            <p className="eyebrow">HANDPICKED FOR YOU</p>

            <h2>
              THE <span>COLLECTION</span>
            </h2>

            <p>
              Explore products that define your lifestyle.
            </p>
          </div>

          {/* Category Buttons */}
          <div className="category-list">

            {categories.map((category) => (

              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>

          {/* Product Cards */}
          <div className="product-grid">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onWishlist={toggleWishlist}
                />

              ))

            ) : (

              <div className="empty-state">
                <ShoppingBag size={35} />

                <h3>No products found</h3>

                <p>
                  Try another search or category.
                </p>
              </div>

            )}

          </div>

        </section>

        {/* Newsletter Section */}
        <section className="newsletter">

          <CheckCircle size={28} />

          <h2>STYLE. QUALITY. LUXE.</h2>

          <p>
            Discover something exceptional, every day.
          </p>

        </section>

      </main>

      {/* Footer */}
      <Footer />

    </>
  );
}

export default App;

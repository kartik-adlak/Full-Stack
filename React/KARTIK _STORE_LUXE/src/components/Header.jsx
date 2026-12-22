
import {
  ShoppingBag,
  Search,
  Heart,
  ShoppingCart,
  UserRound
} from "lucide-react";

function Header({ cartCount, search, setSearch, wishlistCount }) {
  return (
    <header className="header">
      <div className="header-container">

        <a href="#" className="logo">
          <ShoppingBag size={27} />
          <span>KARTIK <b>LUXE.</b></span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Collection</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className="icon-button" aria-label="Wishlist">
            <Heart size={21} />
            <span className="count">{wishlistCount}</span>
          </button>

          <button className="icon-button" aria-label="Shopping cart">
            <ShoppingCart size={22} />
            <span className="count">{cartCount}</span>
          </button>

          <button className="login-button">
            <UserRound size={19} />
            <span>Account</span>
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;


import {
  ShoppingBag,
  Search,
  ShoppingCart,
  UserRound,
} from "lucide-react";

function Header() {
  return (
    <header className="w-full bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl">
              <ShoppingBag size={26} />
            </div>

            <h1 className="text-2xl font-bold">
              Kartik Store
            </h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-white rounded-xl px-4 py-2 w-96">
            <Search size={20} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              className="w-full outline-none px-3 text-gray-800"
            />
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-5">

            <button className="hover:text-blue-400 transition">
              <Search size={23} className="md:hidden" />
            </button>

            <button className="relative hover:text-blue-400 transition">
              <ShoppingCart size={25} />

              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            <button className="flex items-center gap-2 hover:text-blue-400 transition">
              <UserRound size={24} />
              <span className="hidden sm:block">Login</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="bg-green-500 px-10 py-2 flex justify-between items-center sticky top-0 z-999">
        <Link to={"/"} className="text-2xl font-bold">
          My Store
        </Link>

        <div className="flex gap-5">
          <Link to={"/products"}>Products</Link>
          <Link to={"/add-product"}>Add Product</Link>
        </div>
      </div>
    </>
  );
};

export default Header;
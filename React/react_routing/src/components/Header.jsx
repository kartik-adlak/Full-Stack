import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="w-full border bg-blue-600 p-3 flex justify-between items-center">
        <Link to={"/"} className="text-3xl text-white font-extrabold">
          My Webiste
        </Link>

        <div className="flex gap-5">
          <Link
            to={"/register"}
            className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white"
          >
            Register
          </Link>
          <Link
            to={"/login"}
            className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white"
          >
            Login
          </Link>
        </div>
      </div>
    </>

  );

};

export default Header;
import { use, useState } from "react";
import { MdTry } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import api from "../config/AxiosConfig";

const AddProduct = () => {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    id: "",
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((previous) => ({ ...previous, [name]: value }));
  };

  const handleValidation = () => {
    let tempError = {};

    if (product.id <= 20) {
      tempError.id = "Id must be greater than 20";
    }

    if (!/^[A-Za-z\d ]+$/.test(product.title) || product.title.length < 5) {
      tempError.title = "Only Alphanumeric Values are allowed";
    }

    setError(tempError);

    return Object.keys(tempError).length > 0 ? false : true;
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();

    if (!handleValidation()) {
      alert("Please user Valid Inputs");
      return;
    }

    console.log(product);

    setLoading(true);
    try {
      const res = await api.post("/products", product);
      alert("product Added");
      setProduct({
        id: "",
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="h-[85vh] flex justify-center items-center">
        <form
          className="rounded border shadow flex flex-col p-3 w-xl gap-4 "
          onSubmit={handleSaveProduct}
        >
          <caption>Add New Product</caption>
          <div className="flex flex-col">
            <input
              type="number"
              name="id"
              placeholder="Product ID"
              value={product.id}
              onChange={handleChange}
              className="border border-gray-400 p-2 rounded focus:outline-green-400 "
              required
            />
            {error.id && (
              <span className="text-red-500 text-sm">{error.id}</span>
            )}
          </div>
          <div className="flex flex-col">
            <input
              type="text"
              name="title"
              placeholder="Product title"
              value={product.title}
              onChange={handleChange}
              className="border border-gray-400 p-2 rounded focus:outline-green-400 "
              required
            />
            {error.title && (
              <span className="text-red-500 text-sm">{error.title}</span>
            )}
          </div>

          <input
            type="number"
            name="price"
            placeholder="Price (in Dollars)"
            value={product.price}
            onChange={handleChange}
            className="border border-gray-400 p-2 rounded focus:outline-green-400 "
            required
          />
          <textarea
            name="description"
            placeholder="Product Description"
            value={product.description}
            onChange={handleChange}
            className="border border-gray-400 p-2 rounded focus:outline-green-400 "
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Product Category"
            value={product.category}
            onChange={handleChange}
            className="border border-gray-400 p-2 rounded focus:outline-green-400 "
            required
          />
          <input
            type="url"
            name="image"
            placeholder="Product Image URL"
            value={product.image}
            onChange={handleChange}
            className="border border-gray-400 p-2 rounded focus:outline-green-400 "
            required
          />
          <div className="flex justify-between">
            <button
              className="bg-gray-300 py-3 px-5 rounded hover:bg-gray-400 disabled:cursor-not-allowed"
              onClick={() => navigate("/products")}
              disabled={loading}
            >
              Back to Products
            </button>
            <button
              type="submit"
              className="bg-green-300 py-3 px-5 rounded hover:bg-green-400 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? "Saving" : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddProduct;
import { useState } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import api from "../../config/AxiosConfig";

const ProductEditModal = ({ isOpen, onClose, product }) => {
  const [tempProduct, setTempProduct] = useState(product);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTempProduct((previous) => ({ ...previous, [name]: value }));
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();

    console.log(product);

    setLoading(true);
    try {
      const res = await api.put(`/products/${tempProduct.id}`, tempProduct);
      alert("Product Edited Successfully");
      onClose();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return null;
  }
  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center">
        <div className="bg-white rounded w-3xl h-[75vh]">
          <div className="border-b p-3 flex justify-between items-center ">
            <div className="text-xl">Edit Product</div>

            <IoMdCloseCircleOutline
              className="text-2xl hover:text-red-500 hover:cursor-pointer"
              onClick={onClose}
            />
          </div>
          <div className="p-3">
            <form className="flex flex-col gap-5" onSubmit={handleSaveProduct}>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col">
                  <input
                    type="number"
                    name="id"
                    placeholder="Product ID"
                    value={tempProduct.id}
                    onChange={handleChange}
                    className="border border-gray-400 p-2 rounded focus:outline-green-400 disabled:bg-gray-200"
                    required
                    disabled
                  />
                </div>
                <div className="flex flex-col">
                  <input
                    type="text"
                    name="title"
                    placeholder="Product title"
                    value={tempProduct.title}
                    onChange={handleChange}
                    className="border border-gray-400 p-2 rounded focus:outline-green-400 "
                    required
                  />
                </div>

                <input
                  type="number"
                  name="price"
                  placeholder="Price (in Dollars)"
                  value={tempProduct.price}
                  onChange={handleChange}
                  className="border border-gray-400 p-2 rounded focus:outline-green-400 "
                  required
                />
                <textarea
                  name="description"
                  placeholder="Product Description"
                  value={tempProduct.description}
                  onChange={handleChange}
                  rows={4}
                  className="border border-gray-400 p-2 rounded focus:outline-green-400 "
                  required
                />
                <input
                  type="text"
                  name="category"
                  placeholder="Product Category"
                  value={tempProduct.category}
                  onChange={handleChange}
                  className="border border-gray-400 p-2 rounded focus:outline-green-400 "
                  required
                />
                <input
                  type="url"
                  name="image"
                  placeholder="Product Image URL"
                  value={tempProduct.image}
                  onChange={handleChange}
                  className="border border-gray-400 p-2 rounded focus:outline-green-400 "
                  required
                />
              </div>
              <div className="flex justify-between">
                <button
                  className="bg-gray-300 py-3 px-5 rounded hover:bg-gray-400 disabled:cursor-not-allowed"
                  onClick={onClose}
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
        </div>
      </div>
    </>
  );
};

export default ProductEditModal;
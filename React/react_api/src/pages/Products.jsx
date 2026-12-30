import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";
import { FiEdit } from "react-icons/fi";
import { IoTrash } from "react-icons/io5";
import ProductEditModal from "../components/products/ProductEditModal";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isProductEditModalOpen, setIsProductEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");

      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length >= 0 ? (
        <div className="w-full grid grid-cols-4 gap-5 p-5">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="relative border  rounded shadow hover:cursor-pointer"
            >
              {/* My Card */}
              <div
                className=" p-3 h-full"
                onClick={() => navigate(`/productDetails/${item.id}`)}
              >
                <div className="h-50">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xl" title={item.title}>
                    {item.title.length > 50
                      ? item.title.slice(0, 50) + "..."
                      : item.title}
                  </p>
                  <p className="italics">₹ {item.price * 100}</p>
                </div>
              </div>
              {/* Action buttons */}
              <div className="flex gap-3 absolute top-2 right-2 ">
                <div
                  className="border p-1.5 rounded-full hover:bg-green-300"
                  onClick={() => {
                    setIsProductEditModalOpen(true);
                    setSelectedProduct(item);
                  }}
                >
                  <FiEdit />
                </div>
                <div className="border p-1.5 rounded-full hover:bg-red-300">
                  <IoTrash />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className=" text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}

      {isProductEditModalOpen && (
        <ProductEditModal
          isOpen={isProductEditModalOpen}
          onClose={() => setIsProductEditModalOpen(false)}
          product={selectedProduct}
        />
      )}
    </>
  );
};

export default Products;
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";

const ProductDetails = () => {
  const productId = useParams().id;

  const [product, setProduct] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProductDetails = async (productId) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(`/products/${productId}`);
      setProduct(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails(productId);
  }, [productId]);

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
      ) : (
        <div className="min-h-screen gg-gray-100 p-5">
          <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
             
            <div className="flex justify-center items-center">
              <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-80 object-contain"
              />
            </div>

            <div>
              <p>
                {product.category}
              </p>

              <h1>
                {product.title}
              </h1>

              <p></p>

              <h2>
                {product.description}
              </h2>


              <div>
                <button>
                  Add To cart
                </button>

                <button>
                  buy now
                </button>
              </div>
            </div>
              
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
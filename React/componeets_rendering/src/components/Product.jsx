const Product = (props) => {

  function AddtoCart() {
    props.selectedProduct(props.pdtName);
  }

  return (
    <>
      <div className="border rounded m-3 p-5 w-lg">

        <div className="text-lg font-bold text-red-400">
          {props.pdtName}
        </div>

        <button
          className="border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded"
          onClick={AddtoCart}
        >
          Add to Cart
          
        </button>

      </div>
    </>
  );
};

export default Product;
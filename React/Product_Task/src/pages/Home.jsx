
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "boAt Headphones",
    category: "Electronics",
    price: 1499,
    rating: 4.5,
    image: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Accessories",
    price: 2499,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1629581081513-b5bd49769ff2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 3,
    name: "Gaming Mouse",
    category: "Accessories",
    price: 799,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1616296425622-4560a2ad83de?q=80&w=1013&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1299,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1567339917203-6cf054cb35d9?q=80&w=1118&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  }
];

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>
    </div>
  );
}

export default Home;

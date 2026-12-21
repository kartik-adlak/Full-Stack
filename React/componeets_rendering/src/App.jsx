import Product from "./components/Product";
import Home from "./pages/Home";
import LikeButton from "./components/LikeButton";
import Student from "./components/Student";

function App() {
  return (
    <>
      <Home />

      <Student/>

      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-2xl font-bold mb-6 text-center">
            Instagram Post
          </h1>

          <LikeButton />
          

        </div>
      </div>
    </>
  );
}

export default App;
import Header from "./components/Header";
import Hero from "./components/Hero";
import Home from "./pages/Home";
import LoginDashboard from "./components/LoginDashboard";

function App() {
  return (
    <>

      <LoginDashboard />
      
      <Header />

      <Hero/>

      <Home/>
    </>
  );
}

export default App;
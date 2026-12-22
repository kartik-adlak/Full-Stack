import Navbar from "./components/Navbar"
import Student from "./components/Student"
import Welcome from "./components/Welcome"
import About from "./components/About"
import Skills from "./components/Skills"
import Counter from "./components/Counter"

function App() {
  return (
    <>
       <Counter/>
      <Navbar/>
      <Welcome/> 
      <About/>
      <Skills/>


      <div className="min-h-screen bg-gray-100">

        {/* Navbar */}
        <nav className="bg-blue-600 p-5 text-white">
          <h1 className="text-2xl font-bold">
            My Website
          </h1>
        </nav>

        {/* Main Section */}
        <div className="p-10 text-center">

          <h1 className="text-4xl font-bold text-gray-800">
            Welcome to React
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            I am learning React and Tailwind CSS.
          </p>

          <button className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-800">
            Get Started
          </button>

        </div>

          <div className="bg-blue-500 p-10 text-white">
            <h1 className="text-4xl mt-4 ml-18">
              Hello Kartik
            </h1>

            <p className="text-lg mt-4 ml-20">
              I am Learning React.
            </p>

            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg mt-5 ml-25">
              Click Me
            </button>


            <Student/>
          
          </div>



      </div>


 
    </>
  )
}

export default App

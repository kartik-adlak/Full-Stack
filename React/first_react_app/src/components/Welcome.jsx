// function Welcome() {
//     return(
//         <div>
//             <h1>Welcome To React!</h1>
//             <p>Let's Learn React Step by Step.</p>
//         </div>
//     )
// }

// export default Welcome











function Welcome() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gray-950 px-6 text-white"
    >
      <div className="text-center">

        <p className="text-blue-400 text-lg font-semibold">
          Hello, I am
        </p>

        <h1 className="mt-4 text-5xl font-bold">
          Kartik Adlak
        </h1>

        <h2 className="mt-4 text-2xl text-gray-300">
          Frontend Developer
        </h2>

        <p className="mt-5 text-gray-400">
          I am learning React and building amazing websites.
        </p>

        <button className="mt-8 rounded-lg bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700">
          View My Projects
        </button>

      </div>
    </section>
  )
}

export default Welcome
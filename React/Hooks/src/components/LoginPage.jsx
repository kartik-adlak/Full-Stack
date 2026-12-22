
import { useState } from "react";

function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {

    e.preventDefault();

    const LoginDataPacket = {
      email: email,
      password: password,
    };

    console.log("Login Successful", LoginDataPacket);

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back!
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to your account
        </p>

        <form onSubmit={handleLogin}>

          <div className="mb-5">
            <label className="block font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex justify-between items-center mb-6 text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot" className="text-indigo-600">
              Forgot Password?
            </a>

          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-500 mt-6 text-sm">
          Don't have an account?

          <a href="#signup" className="text-indigo-600 font-semibold ml-1">
            Sign Up
          </a>
        </p>

      </div>
    </div>
  );
}

export default LoginPage;

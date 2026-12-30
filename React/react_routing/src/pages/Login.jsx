import { useState } from "react";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const LoginDataPacket = {
      userName: userName,
      password: password,
    };

    console.log("Login Successfull", LoginDataPacket);
  };

  return (
    <>
      <div className="h-[90vh] flex justify-center  items-center">
        <div className="w-md h-max p-4 rounded border shadow">
          <h1 className="text-center text-2xl font-bold uppercase">Login</h1>

          <form onSubmit={handleSubmit} className="grid gap-3 mt-10">
            <input
              type="text"
              name="userName"
              value={userName}
              placeholder="Enter your UserName"
              className="border border-gray-300 p-2 rounded "
              onChange={(e) => setUserName(e.target.value)}
            />
            <input
              type="password"
              name="password"
              value={password}
              placeholder="Your Password"
              className="border border-gray-300 p-2 rounded "
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              className="w-min border rounded py-2 px-5 bg-blue-600 hover:bg-blue-800 text-white"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
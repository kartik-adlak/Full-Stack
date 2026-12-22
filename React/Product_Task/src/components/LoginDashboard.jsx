
import { useState } from "react";
import { UserRound, Lock, Mail, Crown, Eye, EyeOff } from "lucide-react";

function LoginDashboard() {

  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#101014] flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-[#1C1C22] border border-white/10 rounded-3xl p-8 shadow-2xl">

        <div className="text-center mb-8">
          <Crown className="text-[#D4AF73] mx-auto mb-3" size={35} />

          <h1 className="text-3xl font-bold text-white tracking-wider">
            KARTIK <span className="text-[#D4AF73]">LUXE</span>
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Welcome to your premium account
          </p>
        </div>

        {isLogin ? (

          <div className="text-center py-8">
            <UserRound className="text-[#D4AF73] mx-auto" size={55} />

            <h2 className="text-2xl text-white font-bold mt-5">
              Welcome Kartik!
            </h2>

            <p className="text-green-400 mt-2">
              You are successfully logged in.
            </p>

            <button
              onClick={() => setIsLogin(false)}
              className="w-full mt-8 bg-red-500/10 text-red-400 border border-red-500/20 py-3 rounded-xl hover:bg-red-500/20 transition"
            >
              Logout
            </button>
          </div>

        ) : (

          <div>

            <h2 className="text-white text-xl font-semibold mb-6">
              Sign In
            </h2>

            <label className="text-gray-300 text-sm">
              Email Address
            </label>

            <div className="flex items-center gap-3 bg-[#111114] border border-white/10 rounded-xl px-4 mt-2 mb-5">
              <Mail size={18} className="text-[#D4AF73]" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent py-3 outline-none text-white placeholder:text-gray-600"
              />
            </div>

            <label className="text-gray-300 text-sm">
              Password
            </label>

            <div className="flex items-center gap-3 bg-[#111114] border border-white/10 rounded-xl px-4 mt-2">
              <Lock size={18} className="text-[#D4AF73]" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full bg-transparent py-3 outline-none text-white placeholder:text-gray-600"
              />

              <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeOff size={18} className="text-gray-400" />
                ) : (
                  <Eye size={18} className="text-gray-400" />
                )}
              </button>
            </div>

            <button
              onClick={() => setIsLogin(true)}
              className="w-full mt-8 bg-[#D4AF73] text-black font-bold py-3 rounded-xl hover:bg-[#E8C991] hover:scale-[1.02] transition duration-300"
            >
              SIGN IN
            </button>

            <p className="text-center text-gray-500 text-xs mt-6">
              Premium experience. Designed for you.
            </p>

          </div>

        )}

      </div>
    </div>
  );
}

export default LoginDashboard;

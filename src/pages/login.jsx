import { useState } from "react";
import { FaClinicMedical, FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@pharmacy.com" && password === "123456") {
      navigate("/dashboard");
    } else {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br-from-green-50 to-green-100">
      <div className="bg-white shadow-xl rounded-xl flex w-full max-w-4xl overflow-hidden">

        {/* Left Side */}
        <div className="hidden md:flex w-1/2 bg-green-600 text-white flex-col items-center justify-center p-10">
          <FaClinicMedical size={80} className="mb-4" />
          <h2 className="text-3xl font-bold">Pharmacy System</h2>
          <p className="mt-2 text-green-100 text-center">
            Manage medicines, sales and inventory easily.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Login to Your Account
          </h2>

          {error && (
            <p className="bg-red-100 text-red-600 p-2 rounded mb-4">
              {error}
            </p>
          )}

          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email */}
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full pl-10 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password with eye */}
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full pl-10 pr-10 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-500 hover:text-green-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-4">
            Forgot password? <span className="text-green-600 cursor-pointer">Reset</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
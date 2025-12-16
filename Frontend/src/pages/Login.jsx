import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(prev => !prev);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      let response;

      if (isLogin) {
        // 🔐 LOGIN
        response = await api.post("/auth/login", { email, password });
        setMessage("✅ Login successful");
      } else {
        // 📝 SIGNUP
        response = await api.post("/auth/signup", { name, email, password });
        setMessage("🎉 Your account has been created successfully");
      }

      // ✅ Save JWT
      localStorage.setItem("token", response.data);

      // ⏳ Redirect after 1.5s
      setTimeout(() => navigate("/products"), 1500);

    } catch (err) {
      setMessage("❌ Authentication failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

        <h2 className="text-2xl font-bold text-center text-green-700">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        {/* ✅ Success / Error Message */}
        {message && (
          <p className="text-center mt-4 text-green-600 font-medium">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 mt-6">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full border px-4 py-2 rounded-lg"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg"
            required
          />

          <button className="w-full bg-green-600 text-white py-2 rounded-lg">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center mt-5">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={toggleForm}
            className="text-green-700 cursor-pointer ml-2"
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

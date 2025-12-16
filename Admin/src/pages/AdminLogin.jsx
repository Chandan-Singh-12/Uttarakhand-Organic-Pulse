import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

export default function AdminLogin() {
  const { login, admin } = useAdminAuth(); // assume admin stores login status
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Auto-redirect if already logged in
  useEffect(() => {
    if (admin) {
      navigate("/admin/dashboard");
    }
  }, [admin, navigate]);

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await login(email, password);
  } catch {
    alert("Invalid admin credentials");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          Admin Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg"
            required
          />
          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
            Login
          </button>

          <p className="text-center text-sm mt-4">
  New admin?{" "}
  <span
    onClick={() => navigate("/admin/signup")}
    className="text-green-700 cursor-pointer font-semibold"
  >
    Create account
  </span>
</p>

        </form>
      </div>
    </div>
  );
}

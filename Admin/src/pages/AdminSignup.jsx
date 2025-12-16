import { useState } from "react";
import api from "../services/adminApi";
import { useNavigate } from "react-router-dom";

export default function AdminSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/auth/signup", {
      ...form,
      role: "ADMIN", // 🔐 FORCED ROLE
    });

    alert("Admin created successfully");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={submit}
        className="bg-white p-6 rounded shadow w-96 space-y-3"
      >
        <h2 className="text-xl font-bold text-center">Admin Signup</h2>

        <input
          placeholder="Name"
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        {/* ❌ ROLE DROPDOWN REMOVED */}

        <button className="bg-green-600 text-white w-full py-2 rounded">
          Create Admin
        </button>
      </form>
    </div>
  );
}

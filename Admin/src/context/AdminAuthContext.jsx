

import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import api from "../services/adminApi";

// 1️⃣ Create context
const AdminAuthContext = createContext();

// 2️⃣ Provider
export const AdminAuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // Check token on load
  const [token, setToken] = useState(() => localStorage.getItem("token"));
// const [admin, setAdmin] = useState(() => {
//   const savedToken = localStorage.getItem("token");
//   if (!savedToken) return false;

//   try {
//     const decoded = jwtDecode(savedToken);
//     return decoded.role === "ADMIN";
//   } catch {
//     return false;
//   }
// });


const [admin, setAdmin] = useState(() => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    return jwtDecode(token).role === "ROLE_ADMIN";
  } catch {
    return false;
  }
});

 const login = async (email, password) => {
  try {
    const res = await api.post("/auth/login", { email, password });
    const jwt = res.data;

    // const decoded = jwtDecode(jwt);
    
const decoded = jwtDecode(jwt);
console.log("JWT:", decoded);
if (decoded.role !== "ROLE_ADMIN") {
  throw new Error("Not admin");
}
    localStorage.setItem("token", jwt);
    setToken(jwt);
    setAdmin(true);
    navigate("/admin/dashboard");
  } catch (err) {
    setAdmin(false);
    alert("Only admins are allowed");
  }
};

  // 4️⃣ Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAdmin(false);
    navigate("/admin/login");
  };

  // 5️⃣ Provider value
  return (
    <AdminAuthContext.Provider value={{ admin, token, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

// 6️⃣ Hook
export const useAdminAuth = () => useContext(AdminAuthContext);

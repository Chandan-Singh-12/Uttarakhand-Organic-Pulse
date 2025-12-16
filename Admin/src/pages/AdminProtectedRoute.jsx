import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function AdminProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/admin/login" />;

  try {
    const decoded = jwtDecode(token);
    if (decoded.role !== "ROLE_ADMIN") {
  return <Navigate to="/" />;
}
    return children;
  } catch {
    localStorage.removeItem("token");
    return <Navigate to="/admin/login" />;
  }
}

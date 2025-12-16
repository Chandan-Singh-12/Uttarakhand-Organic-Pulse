import { Link } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

export default function AdminNavbar() {
  const { logout } = useAdminAuth();

  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between">
      <div className="font-bold">Admin Panel</div>
      <div className="space-x-4">
        <Link to="/admin/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/admin/products" className="hover:underline">Products</Link>
        <Link to="/admin/orders" className="hover:underline">Orders</Link>
        <Link to="/admin/feedback" className="hover:underline">Feedback</Link>
        <button onClick={logout} className="ml-4 bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
      </div>
    </nav>
  );
}

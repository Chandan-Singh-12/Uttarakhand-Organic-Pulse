import AdminNavbar from "../components/AdminNavbar";
import { Package, ShoppingCart, MessageSquare, IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavbar />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-green-800">
            Uttarakhand Organic Pulse 🌾
          </h1>
          <p className="text-gray-600 mt-2">
            Admin Dashboard – Manage organic products, orders & customers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <DashboardCard
            title="Total Products"
            value="24"
            icon={<Package size={28} />}
            color="bg-green-600"
          />
          <DashboardCard
            title="Total Orders"
            value="128"
            icon={<ShoppingCart size={28} />}
            color="bg-blue-600"
          />
          <DashboardCard
            title="Revenue"
            value="₹52,400"
            icon={<IndianRupee size={28} />}
            color="bg-yellow-600"
          />
          <DashboardCard
            title="Feedback"
            value="36"
            icon={<MessageSquare size={28} />}
            color="bg-purple-600"
          />
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* About */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-green-700 mb-3">
              About Uttarakhand Organic Pulse
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Uttarakhand Organic Pulse is committed to delivering
              high-quality, chemical-free pulses directly from farmers
              of Uttarakhand. This admin panel helps you manage products,
              customer orders, payments, and feedback efficiently.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <ActionButton label="Add Product" link="/admin/products" />
              <ActionButton label="View Orders" link="/admin/orders" />
              <ActionButton label="Manage Feedback" link="/admin/feedback" />
              <ActionButton label="Dashboard" link="/admin/dashboard" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function DashboardCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-2xl font-bold mt-1">{value}</h3>
      </div>
      <div
        className={`text-white p-3 rounded-full ${color}`}
      >
        {icon}
      </div>
    </div>
  );
}

function ActionButton({ label, link }) {
  return (
    <Link
      to={link}
      className="text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
    >
      {label}
    </Link>
  );
}

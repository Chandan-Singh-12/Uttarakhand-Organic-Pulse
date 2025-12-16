import { Routes, Route, Navigate } from "react-router-dom";
import { AdminAuthProvider } from "./context/AdminAuthContext";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProductsAdmin from "./pages/ProductsAdmin";
import OrdersAdmin from "./pages/OrdersAdmin";
import FeedbackAdmin from "./pages/FeedbackAdmin";
import AdminSignup from "./pages/AdminSignup";
import AdminProtectedRoute from "./pages/AdminProtectedRoute";

function App() {
  return (
    <AdminAuthProvider>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/signup" element={<AdminSignup />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <AdminProtectedRoute>
              <ProductsAdmin />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminProtectedRoute>
              <OrdersAdmin />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/feedback"
          element={
            <AdminProtectedRoute>
              <FeedbackAdmin />
            </AdminProtectedRoute>
          }
        />

        {/* DEFAULT */}
        <Route path="*" element={<Navigate to="/admin/login" />} />
      </Routes>
    </AdminAuthProvider>
  );
}

export default App;

import { useEffect, useState } from "react";
import api from "../services/adminApi";
import AdminNavbar from "../components/AdminNavbar";

export default function OrdersAdmin() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");

      // ✅ FIX: ensure orders is always an array
      if (Array.isArray(res.data)) {
        setOrders(res.data);
      } else if (Array.isArray(res.data.content)) {
        // Spring pagination case
        setOrders(res.data.content);
      } else if (Array.isArray(res.data.data)) {
        // Wrapped response case
        setOrders(res.data.data);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Failed to fetch orders", err);
      setOrders([]);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, null, {
        params: { status },
      });
      fetchOrders();
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <AdminNavbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Orders</h1>

        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-green-700 text-white">
              <th className="p-2">User</th>
              <th>Payment</th>
              <th>Address</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map(o => (
                <tr key={o.id} className="border-b">
                  <td className="p-2">{o.user?.email || "N/A"}</td>
                  <td>{o.paymentType || o.paymentMode}</td>
                  <td>{o.shippingAddress || o.address}</td>
                  <td>₹{o.totalAmount}</td>
                  <td>
                    <select
                      value={o.status}
                      onChange={e =>
                        updateStatus(o.id, e.target.value)
                      }
                      className="border p-1 rounded"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

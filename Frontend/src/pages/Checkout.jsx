import { useState } from "react";
import { useCart } from "../context/CartContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";


export default function Checkout() {
    const { cart, total } = useCart();
    const navigate = useNavigate();


    const [address, setAddress] = useState("");
    const [paymentMode, setPaymentMode] = useState("COD");


    const placeOrder = async () => {
        const order = {
            items: cart.map(c => ({ productId: c.id, quantity: c.qty })),
            totalAmount: total,
            address,
            paymentMode
        };


        await api.post("/orders", order);
        navigate("/order-success");
    };


    return (
        <div className="p-6 mt-12 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Checkout</h1>


            <textarea
                placeholder="Shipping Address"
                className="w-full border p-2 mb-4"
                onChange={e => setAddress(e.target.value)}
            />


            <select
                className="w-full border p-2 mb-4"
                onChange={e => setPaymentMode(e.target.value)}
            >
                <option value="COD">Cash on Delivery</option>
                <option value="UPI">UPI</option>
                <option value="CARD">Debit / Credit Card</option>
                <option value="QR">QR Scan</option>
            </select>


            <h2 className="font-bold mb-2">Total: ₹{total}</h2>


            <button
                onClick={placeOrder}
                className="w-full bg-green-600 text-white py-2 rounded"
            >
                Place Order
            </button>
        </div>
    );
}
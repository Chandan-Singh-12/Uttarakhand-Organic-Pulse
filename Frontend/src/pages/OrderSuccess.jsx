import { Link } from "react-router-dom";


export default function OrderSuccess() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-3xl font-bold text-green-700">Order Placed Successfully 🎉</h1>
            <p className="mt-2">Thank you for choosing Uttarakhand Organic Pulse</p>


            <Link
                to="/products"
                className="mt-6 bg-green-600 text-white px-6 py-2 rounded"
            >
                Continue Shopping
            </Link>
        </div>
    );
}
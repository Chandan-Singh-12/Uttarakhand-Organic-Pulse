import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, total } = useCart();

  return (
    <div className="p-6 mt-12">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div
          key={`${item.id}-${item.selectedWeight}`}
          className="flex justify-between mb-3"
        >
          <span>
            {item.title} ({item.selectedWeight}) x {item.qty}
          </span>

          <span>₹{item.price * item.qty}</span>

          <button
            onClick={() =>
              removeFromCart(item.id, item.selectedWeight)
            }
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="font-bold mt-4">Total: ₹{total}</h2>

      <Link
        to="/checkout"
        className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}

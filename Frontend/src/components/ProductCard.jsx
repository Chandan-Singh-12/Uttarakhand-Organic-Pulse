import { useState, useMemo } from "react";
import { useCart } from "../context/CartContext";

const IMAGE_BASE = "http://localhost:8080";

// price multipliers
const PRICE_MAP = {
  "250g": 0.25,
  "500g": 0.5,
  "1kg": 1,
  "2kg": 2,
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  let weights = [];
  try {
    weights =
      typeof product.availableWeights === "string"
        ? JSON.parse(product.availableWeights)
        : product.availableWeights;
  } catch {
    weights = [];
  }

  const [selectedWeight, setSelectedWeight] = useState(
    weights.length ? weights[0] : "1kg"
  );

  // 🔥 Dynamic price
  const dynamicPrice = useMemo(() => {
    const factor = PRICE_MAP[selectedWeight] || 1;
    return Math.round(product.price * factor);
  }, [selectedWeight, product.price]);

  const handleAdd = () => {
    addToCart({
      id: product.id,
      title: product.title,
      imageUrl: product.imageUrl,
      selectedWeight,
      price: dynamicPrice,
    });
  };

  return (
    <div className="bg-white p-4 shadow rounded">
      <img
        src={`${IMAGE_BASE}${product.imageUrl}`}
        className="h-40 w-full object-cover rounded"
        alt={product.title}
      />

      <h3 className="mt-2 font-bold">{product.title}</h3>
      <p className="font-bold text-green-700">₹{dynamicPrice}</p>

      {weights.length > 0 && (
        <select
          className="w-full mt-2 border p-1"
          value={selectedWeight}
          onChange={(e) => setSelectedWeight(e.target.value)}
        >
          {weights.map((w, i) => (
            <option key={i} value={w}>
              {w}
            </option>
          ))}
        </select>
      )}

      <button
        onClick={handleAdd}
        className="mt-3 w-full bg-green-600 text-white py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}

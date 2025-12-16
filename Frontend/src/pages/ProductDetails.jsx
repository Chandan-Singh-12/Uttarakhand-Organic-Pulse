import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

const IMAGE_BASE = "http://localhost:8080";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return null;

  return (
    <div className="p-6">
      <img
        src={`${IMAGE_BASE}${product.imageUrl}`}
        className="h-64 w-full object-cover"
      />

      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p>{product.description}</p>
      <div className="font-bold mt-2">₹{product.price}</div>
    </div>
  );
}

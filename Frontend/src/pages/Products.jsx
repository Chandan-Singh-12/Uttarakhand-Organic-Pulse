import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../services/productApi";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts(category, search)
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, [category, search]);

  return (
    <div className="p-6 mt-12 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
        Organic Pulses
      </h1>

      <div className="flex gap-4 justify-center mb-6">
        <select
          className="p-2 border rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Rajma">Rajma</option>
          <option value="Masoor">Masoor</option>
          <option value="Moong">Moong</option>
          <option value="Gahat">Gahat</option>
          <option value="Bhatt">Bhatt</option>
        </select>

        <input
          type="text"
          placeholder="Search product"
          className="p-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

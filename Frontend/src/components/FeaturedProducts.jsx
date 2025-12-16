import { Link } from "react-router-dom";

export default function FeaturedProducts() {
    const products = [
        { id: 1, name: "Organic Rajma", price: 160, img: "/images/pulse_1.png" },
        { id: 2, name: "Organic Moong Dal", price: 140, img: "/images/pulse_3.png" },
        { id: 3, name: "Organic Chana Dal", price: 130, img: "/images/pulse_2.png" },
    ];

    return (
        <section className="p-6 bg-gray-100">
            <h2 className="text-3xl font-bold text-center mb-8 text-green-700">
                🌿 Featured Organic Pulses
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((p) => (
                    <div
                        key={p.id}
                        className="border rounded-xl text-center p-4 bg-white shadow hover:shadow-lg transition"
                    >
                        <img
                            src={p.img}
                            alt={p.name}
                            className="w-full h-40 object-cover rounded-md"
                        />

                        <h3 className="text-xl font-semibold mt-4">
                            {p.name}
                        </h3>

                        <p className="text-green-700 font-bold text-lg mt-1">
                            ₹{p.price} / kg
                        </p>

                        <span className="inline-block mt-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
                            100% Organic
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-8">
                <Link
                    to="/products"
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
                >
                    View All Products
                </Link>
            </div>
        </section>
    );
}

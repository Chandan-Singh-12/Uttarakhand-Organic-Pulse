import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Slider() {
  const slides = [
    { img: "/images/Rajma.webp", text: "Pure Organic Rajma From Uttarakhand" },
    { img: "/images/Moong.webp", text: "Fresh Moong Dal Grown Naturally" },
    { img: "/images/Gehat.webp", text: "High-Quality Gahat Rich in Nutrients" },
    { img: "/images/Bhatt.jpeg", text: "Soybean from Uttarakhand Organic Pulses" },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % slides.length);
  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);

  useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-72 md:h-[450px] overflow-hidden rounded-2xl shadow-xl mt-20">

      {/* Slide Image */}
      <img
        src={slides[current].img}
        alt="Organic Pulses"
        className="w-full h-full object-cover transition-all duration-700 ease-in-out"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Slide Caption */}
      <div className="absolute bottom-8 left-6 text-white z-10">
        <h2 className="text-2xl md:text-4xl font-bold drop-shadow-lg">
          {slides[current].text}
        </h2>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 flex justify-center w-full gap-2 z-20">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${
              current === i ? "bg-green-500 scale-110" : "bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70 transition"
      >
        <FaChevronLeft size={18} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/70 transition"
      >
        <FaChevronRight size={18} />
      </button>
    </div>
  );
}

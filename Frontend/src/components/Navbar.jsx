import { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide text-green-700">
          Uttarakhand Organic Pulse
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-medium text-green-700">
          <li>
            <Link to="/" className="hover:text-green-500 transition">Home</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-green-500 transition">About</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-green-500 transition">Contact</Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-green-500 transition">All Products</Link>
          </li>
          <li>
            <Link
              to="/cart"
              className="flex items-center gap-2 hover:text-green-500 transition"
            >
              <FaShoppingCart />
              Cart
            </Link>
          </li>
        </ul>

        {/* Login Button */}
        <div className="hidden md:block">
          <Link
            to="/login"
            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-2xl text-green-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white/90 backdrop-blur-md shadow-inner px-5 pt-2 pb-5 space-y-4 text-lg font-medium text-green-700 transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <Link to="/" onClick={() => setOpen(false)} className="block hover:text-green-500">Home</Link>

        <Link to="/about" onClick={() => setOpen(false)} className="block hover:text-green-500">About</Link>

        <Link to="/contact" onClick={() => setOpen(false)} className="block hover:text-green-500">Contact</Link>
        <Link to="/products" onClick={() => setOpen(false)} className="block hover:text-green-500">All Products</Link>

        <Link
          to="/cart"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 hover:text-green-500"
        >
          <FaShoppingCart /> Cart
        </Link>

        <Link
          to="/login"
          onClick={() => setOpen(false)}
          className="block bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 w-fit"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLeaf, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-10 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">

        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FaLeaf className="text-green-300" /> Uttarakhand Organic Pulse
          </h2>
          <p className="mt-3 text-green-100 text-sm">
            100% natural and organic pulses sourced from the Himalayan farms of
            Uttarakhand. Pure, healthy, and chemical-free.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-green-100 text-sm">
            <li className="hover:text-green-300 cursor-pointer">Home</li>
            <li className="hover:text-green-300 cursor-pointer">Products</li>
            <li className="hover:text-green-300 cursor-pointer">About Us</li>
            <li className="hover:text-green-300 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-3 text-green-100 text-sm">
            <li className="flex items-center gap-2">
              <FaPhone /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> organicpulse@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> Dehradun, Uttarakhand, India
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-green-200 text-xl">
            <FaFacebook className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 text-center text-green-200 text-sm border-t border-green-700 pt-4">
        © {new Date().getFullYear()} Uttarakhand Organic Pulse. All Rights Reserved.
      </div>
    </footer>
  );
}
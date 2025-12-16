import React from "react";
import { FaLeaf, FaMountain, FaSeedling } from "react-icons/fa";

export default function About() {
  return (
    <div className="mt-24 sm:mt-24 md:mt-20 lg:mt-20 max-w-7xl mx-auto px-4 sm:px-6 py-10">

      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-700 mb-3">About Us</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Bringing you the purest organic pulses from the Himalayan valleys of Uttarakhand.
        </p>
      </div>

      {/* Mission Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <h2 className="text-3xl font-semibold text-green-700 flex items-center gap-2">
            <FaLeaf className="text-green-500" /> Our Mission
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our mission is to promote authentic Himalayan organic farming and deliver
            chemical-free, nutrient-rich pulses directly from Uttarakhand farms to your home.
            We aim to support local farmers, preserve traditional farming practices, and
            contribute to sustainable agriculture.
          </p>
        </div>
        <img
          src="/images/Mission.jpg"
          alt="Mission"
          className="rounded-2xl shadow-lg object-cover w-full h-72"
        />
      </div>

      {/* Vision Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16 md:flex-row-reverse">
        <img
          src="/images/Vision.jpeg"
          alt="Vision"
          className="rounded-2xl shadow-lg object-cover w-full h-72"
        />
        <div>
          <h2 className="text-3xl font-semibold text-green-700 flex items-center gap-2">
            <FaMountain className="text-green-500" /> Our Vision
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            We envision Uttarakhand becoming a global hub for 100% certified organic pulses.
            Our focus is on building a transparent, eco-friendly supply chain that connects
            local farmers to national and international markets.
          </p>
        </div>
      </div>

      {/* Organic Farming Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-semibold text-green-700 flex items-center gap-2">
            <FaSeedling className="text-green-500" /> Uttarakhand Organic Farming
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Uttarakhand's unique climate, pure water sources, and fertile Himalayan soil make
            it ideal for growing high-quality organic pulses. Farmers here use traditional
            zero-chemical farming methods such as mixed cropping, natural composting, and
            rain-fed irrigation.
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Pulses like <strong>Rajma, Gahat, Bhatt, Masoor,</strong> and <strong>Moong</strong>
            grown in Uttarakhand are known for their rich flavor, purity, and nutritional
            value across India.
          </p>
        </div>
        <img
          src="/images/Farmer.avif"
          alt="Organic Farming"
          className="rounded-2xl shadow-lg object-cover w-full h-72"
        />
      </div>

    </div>
  );
}
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="mt-24 sm:mt-24 md:mt-20 lg:mt-20 max-w-7xl mx-auto px-4 sm:px-6 py-10">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-700">Contact Us</h1>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          We'd love to hear from you! Reach out for product queries, business inquiries, or support.
        </p>
      </div>

      {/* Contact Info + Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Left Section — Contact Info */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Get in Touch</h2>

          <div className="space-y-4">
            <p className="flex items-center gap-3 text-gray-700">
              <FaPhoneAlt className="text-green-600" size={20} />
              <span className="text-lg font-medium">+91 98765 43210</span>
            </p>

            <p className="flex items-center gap-3 text-gray-700">
              <FaEnvelope className="text-green-600" size={20} />
              <span className="text-lg font-medium">support@ukorganicpulse.com</span>
            </p>

            <p className="flex items-center gap-3 text-gray-700">
              <FaMapMarkerAlt className="text-green-600" size={20} />
              <span className="text-lg font-medium">Dehradun, Uttarakhand, India</span>
            </p>
          </div>

          <p className="mt-6 text-gray-600">
            Our team is available 24/7 to assist with your queries.
          </p>
        </div>

        {/* Right Section — Contact Form */}
        <form className="bg-white p-6 rounded-2xl shadow-md border">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            Send Us a Message
          </h2>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="border rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-400"
            ></textarea>

            <button
              type="submit"
              className="bg-green-600 text-white py-3 px-5 rounded-md hover:bg-green-700 transition font-semibold"
            >
              Send Message
            </button>
          </div>
        </form>

      </div>

      {/* Google Map */}
      <div className="mt-14 shadow-lg rounded-2xl overflow-hidden">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/place/Almora,+Uttarakhand+263601/@29.6015614,79.5753503,13z/data=!3m1!4b1!4m6!3m5!1s0x39a0b7328910d81f:0x9811d25dd87d8ed5!8m2!3d29.5892407!4d79.646666!16zL20vMGYzZDNn?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D"
          width="100%"
          height="350"
          loading="lazy"
          className="border-0 w-full"
          allowFullScreen=""
        ></iframe>
      </div>

    </div>
  );
}

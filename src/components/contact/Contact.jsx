import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="mb-6 text-gray-300">
            Have questions or want to know more about our smoothies? Reach out
            to us — we’d love to hear from you!
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-orange-400" /> +251927056715
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-orange-400" /> habtamuashambel@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-orange-400" /> Arbaminch, Ethiopia
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          <form className="bg-white text-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Send us a message</h3>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md w-full transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Juice & Smoothie Shop. All rights reserved.
      </div>
    </footer>
  );
};

export default Contact;

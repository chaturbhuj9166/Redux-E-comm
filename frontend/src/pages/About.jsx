import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-10 flex flex-col items-center justify-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold text-emerald-700 mb-6"
      >
        About Us 🌿
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="max-w-3xl text-gray-700 text-lg leading-relaxed mb-10"
      >
        Welcome to our store! We’re passionate about delivering high-quality products
        that bring joy and value to your life. Every item we offer is carefully selected
        for its design, durability, and affordability.  
        <br />
        <br />
        Our mission is simple — to make your online shopping experience smooth, reliable,
        and enjoyable. Whether you’re browsing for something special or just exploring,
        we’re here to help you every step of the way.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="grid sm:grid-cols-3 gap-8 mt-8 max-w-4xl"
      >
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-emerald-200 transition">
          <h3 className="text-emerald-600 font-semibold text-xl mb-3">💎 Quality</h3>
          <p className="text-gray-600 text-sm">
            We believe in quality over quantity — every product meets our high standards
            before reaching you.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-emerald-200 transition">
          <h3 className="text-emerald-600 font-semibold text-xl mb-3">⚡ Fast Delivery</h3>
          <p className="text-gray-600 text-sm">
            Your time matters. That’s why we ensure quick, safe, and trackable delivery
            for every order.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-emerald-200 transition">
          <h3 className="text-emerald-600 font-semibold text-xl mb-3">💬 Support</h3>
          <p className="text-gray-600 text-sm">
            Need help? Our friendly support team is always here to assist you with any
            questions or concerns.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="mt-12"
      >
      </motion.div>
    </div>
  );
}

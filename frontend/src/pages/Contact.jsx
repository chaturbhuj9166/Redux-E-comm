import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex flex-col items-center justify-center py-16 px-6">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-emerald-700 mb-6 text-center">
        📬 Contact Us
      </h2>

      {/* Description */}
      <p className="text-gray-600 text-center max-w-lg mb-10">
        We'd love to hear from you! Whether you have a question, feedback, or
        just want to say hello — fill out the form below and we’ll get back to
        you soon.
      </p>

      {/* Contact Form */}
      <form className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg border border-emerald-100">
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 outline-none"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Message</label>
          <textarea
            rows="5"
            placeholder="Type your message..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 outline-none resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg shadow-md transition-all"
        >
          Send Message
        </button>
      </form>

      {/* Extra Info */}
      <div className="mt-12 text-gray-600 text-center">
        <p>📍 Lucknow, India</p>
        <p>📧 support@yourwebsite.com</p>
        <p>📞 +91 98765 43210</p>
      </div>
    </div>
  );
}

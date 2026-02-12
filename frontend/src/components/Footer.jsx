import React from "react";
import { FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-gray-800 to-slate-900 text-gray-300 py-6 mt-16">
      <div className="max-w-7xl mx-auto text-center space-y-3">
        
        <p className="text-sm">
          &copy; {new Date().getFullYear()} | All Rights Reserved
        </p>

        <p className="text-sm">
          Made with{" "}
          <FaHeart className="inline text-red-500 mx-1 animate-pulse" /> 
          by{" "}
          <a
            href="https://github.com/chaturbhuj9166"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 transition duration-300 font-medium"
          >
            Chaturbhuj Joshi
          </a>
        </p>

      </div>
    </footer>
  );
}

export default Footer;

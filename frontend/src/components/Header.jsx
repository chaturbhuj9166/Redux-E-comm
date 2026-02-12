import React from "react";
import { Link } from "react-router-dom";
import { RiShoppingCartFill } from "react-icons/ri";
import { BiLogInCircle } from "react-icons/bi";
import { useSelector } from "react-redux";

export default function Header() {
  const { cartIds } = useSelector((state) => state.cart);
  const cartCount = cartIds.length;

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-gray-800 to-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-white tracking-wide">
          🛒 E-Shop
        </div>

        {/* Menu */}
        <nav className="hidden md:flex space-x-8 text-gray-300 font-medium">
          <Link
            to="/"
            className="hover:text-emerald-400 transition duration-300"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-emerald-400 transition duration-300"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:text-emerald-400 transition duration-300"
          >
            Contact
          </Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-6 text-white">
          
          {/* Cart */}
          <Link to="/cart" className="relative group">
            <RiShoppingCartFill
              size={26}
              className="group-hover:text-emerald-400 transition duration-300"
            />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-emerald-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Login */}
          <Link to="/login">
            <BiLogInCircle
              size={26}
              className="hover:text-emerald-400 transition duration-300"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}

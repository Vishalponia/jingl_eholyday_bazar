import React, { useState } from "react";
import img1 from "../assets/download.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-gray-700 to-gray-500 text-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo + Name */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <img
              src={img1}
              alt="Logo"
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover"
            />
            <span className="font-bold text-base sm:text-lg md:text-xl whitespace-nowrap">
              Jingle Holiday Bazar
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a className="hover:text-yellow-400" href="#">Home</a>
            <a className="hover:text-yellow-400" href="#">About Us</a>
            <a className="hover:text-yellow-400" href="#">Domestic</a>
            <a className="hover:text-yellow-400" href="#">International</a>
            <a className="hover:text-yellow-400" href="#">Places</a>
            <a className="hover:text-yellow-400" href="#">Packages</a>
            <a className="hover:text-yellow-400" href="#">Contact Us</a>
          </div>

          {/* Desktop Contact */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="font-semibold whitespace-nowrap">
              +91-8506922777
            </span>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg shadow">
              Pay Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="text-2xl focus:outline-none"
              aria-label="Toggle Menu"
            >
              {open ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-3 animate-slide-down">
          <a href="#" className="block hover:text-yellow-400">Home</a>
          <a href="#" className="block hover:text-yellow-400">About Us</a>
          <a href="#" className="block hover:text-yellow-400">Domestic</a>
          <a href="#" className="block hover:text-yellow-400">International</a>
          <a href="#" className="block hover:text-yellow-400">Places</a>
          <a href="#" className="block hover:text-yellow-400">Packages</a>
          <a href="#" className="block hover:text-yellow-400">Contact Us</a>

          <div className="pt-3 border-t border-gray-600">
            <span className="block font-semibold">+91-8506922777</span>
            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 mt-2 rounded-lg shadow">
              Pay Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

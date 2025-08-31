import React, { useState } from "react";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between flex-wrap bg-blue-600 p-4 text-white">
      
      <div className="flex items-center flex-shrink-0 mr-6">
        <span className="font-bold text-xl">MyApp</span>
      </div>

      <div className="block lg:hidden">
        <button
          className="px-3 py-2 border rounded text-white border-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      <div
        className={`w-full block flex-grow lg:flex lg:items-center lg:w-auto ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <ul className="lg:flex lg:space-x-6">
          <li className="mt-2 lg:mt-0">
            <a href="#home" className="hover:text-gray-200">
              Home
            </a>
          </li>
          <li className="mt-2 lg:mt-0">
            <a href="#about" className="hover:text-gray-200">
              About
            </a>
          </li>
          <li className="mt-2 lg:mt-0">
            <a href="#contact" className="hover:text-gray-200">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
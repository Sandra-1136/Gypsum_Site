import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">GypsumWorks</h1>
      <ul className="flex space-x-6">
        <li><a href="#home" className="hover:text-blue-600">Home</a></li>
        <li><a href="#about" className="hover:text-blue-600">About</a></li>
        <li><a href="#services" className="hover:text-blue-600">Services</a></li>
        <li><a href="#gallery" className="hover:text-blue-600">Gallery</a></li>
        <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;

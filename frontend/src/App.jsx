// 1️⃣ All imports at the top

import AdminLogin from "./components/Pages/AdminLogin";
import AdminContacts from "./components/Pages/AdminContacts";



import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from "react-router-dom";

// Pages
import Home from "./components/Pages/Home";
import About from "./components/Pages/About";
import Services from "./components/Pages/Services";
import WhyUs from "./components/Pages/WhyUs";
import Gallery from "./components/Pages/Gallery";
import Blogs from "./components/Pages/Blogs";
import Testimonials from "./components/Pages/Testimonials";
import Contact from "./components/Pages/Contact";

// Global CSS
import "./App.css";

// 2️⃣ Component
const App = () => {
  return (
    <Router>
      <div className="App">
        {/* Navbar */}
        <header className="navbar">
          <div className="navbar-container">
            <div className="logo">GypsumWorks</div>
            <nav className="menu">
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/services">Services</NavLink>
              <NavLink to="/why-us">Why Us</NavLink>
              <NavLink to="/gallery">Gallery</NavLink>
              <NavLink to="/blogs">Blogs</NavLink>
              <NavLink to="/testimonials">Testimonials</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </nav>
          </div>
        </header>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/why-us" element={<WhyUs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/contacts" element={<AdminContacts />} />


        </Routes>
      </div>
    </Router>
  );
};

// 3️⃣ Export at the bottom
export default App;

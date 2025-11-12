import React from "react";
import "./Blogs.css";

const Blogs = () => {
  const blogPosts = [
    { title: "Gypsum Interior Trends 2025", desc: "Explore the latest trends in gypsum interior design." },
    { title: "Benefits of POP Ceilings", desc: "Why POP ceilings are preferred in modern homes." },
    { title: "Eco-Friendly Gypsum Materials", desc: "Sustainable options for your interiors." }
  ];

  return (
    <div className="blogs-page-wrapper">
      <div className="blogs-page">
        <h2>Our Blogs</h2>
        <div className="blogs-container">
          {blogPosts.map((blog, index) => (
            <div key={index} className="blog-card">
              <h3>{blog.title}</h3>
              <p>{blog.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer" id="contact">
        <p>
          <img src="https://img.icons8.com/ios-filled/24/FFD700/marker.png" alt="Location" className="footer-icon" />{" "}
          123 Gypsum Street, Kochi, Kerala, India
        </p>

        <p>
          <img src="https://img.icons8.com/ios-filled/24/FFD700/phone.png" alt="Phone" className="footer-icon" />{" "}
          +91 98765 43210 | ✉️ contact@gypsumworks.com
        </p>

        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/facebook-new.png" alt="Facebook" />
          </a>
          <a href="https://www.instagram.com/gypsum_plastering_kerala?utm_source=qr&igsh=azdkNTI3cTg3aWVy" target="_blank" rel="noopener noreferrer">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png" alt="Instagram" />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
            <img src="https://img.icons8.com/ios-filled/50/ffffff/youtube-play.png" alt="YouTube" />
          </a>
        </div>

        <p>&copy; 2025 GypsumWorks. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Blogs;

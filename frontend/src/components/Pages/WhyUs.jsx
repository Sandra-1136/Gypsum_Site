import React from "react";
import "./WhyUs.css";

const whyItems = [
  { icon: "🏆", title: "Expertise", desc: "Over 10 years of interior design excellence." },
  { icon: "💎", title: "Premium Quality", desc: "Eco-friendly, high-grade gypsum materials." },
  { icon: "⏰", title: "On-Time Delivery", desc: "Timely project completion." },
  { icon: "💰", title: "Affordable Luxury", desc: "Elegant designs within budget." },
  { icon: "🤝", title: "Trusted Service", desc: "Hundreds of happy clients." }
];

const WhyUs = () => {
  return (
    <>
      <section className="whyus-page">
        <h2>Why Choose Us?</h2>
        <div className="whyus-container">
          {whyItems.map((item, index) => (
            <div key={index} className="whyus-card">
              <div className="whyus-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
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
    </>
  );
};

export default WhyUs;

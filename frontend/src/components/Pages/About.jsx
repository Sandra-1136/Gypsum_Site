import React from "react";
import "./About.css";
import Certificates from "./Certificates";

const About = () => {
  return (
    <>

    {/* About Us Section */}
<section className="about-section" id="about">
  <h2>About Us</h2>
  <p className="about-desc">
    <b>GypsumWorks</b> has over a decade of expertise in creating stunning interiors using high-quality gypsum materials. Our team combines innovation, craftsmanship, and attention to detail to bring your dream spaces to life.
  </p>

  <div className="about-cards">
    <div className="about-card card-gradient-1">
      <div className="about-icon">🏆</div>
      <h4>Expert Craftsmanship</h4>
      <p>Skilled professionals delivering top-notch interiors with precision.</p>
    </div>
    <div className="about-card card-gradient-2">
      <div className="about-icon">💡</div>
      <h4>Innovative Designs</h4>
      <p>Modern and creative gypsum solutions tailored to your space.</p>
    </div>
    <div className="about-card card-gradient-3">
      <div className="about-icon">🌱</div>
      <h4>Eco-Friendly Materials</h4>
      <p>We use sustainable and premium gypsum for a safe environment.</p>
    </div>
  </div>
</section>

      <Certificates />
      

      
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


export default About;

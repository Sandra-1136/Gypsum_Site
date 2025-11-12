import React from "react";
import "./Testimonials.css";

const testimonials = [
  { name: "Anand P.", feedback: "Excellent workmanship and timely delivery. Highly recommend!" },
  { name: "Meera S.", feedback: "Beautiful design ideas and professional team." },
  { name: "Rajan K.", feedback: "GypsumWorks transformed our home interiors amazingly!" }
];

const Testimonials = () => {
  return (
    <div className="page-wrapper"> {/* Wrapper to push footer down */}
      <div className="page-content">
        <section className="testimonials-page">
          <h2>Testimonials</h2>
          <div className="testimonials-container">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <p>"{t.feedback}"</p>
                <h4>- {t.name}</h4>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-contact">
          <p>
            <img src="https://img.icons8.com/ios-filled/24/FFD700/marker.png" alt="Location" className="footer-icon" />{" "}
            123 Gypsum Street, Kochi, Kerala, India
          </p>

          <p>
            <img src="https://img.icons8.com/ios-filled/24/FFD700/phone.png" alt="Phone" className="footer-icon" />{" "}
            +91 98765 43210 | ✉️ contact@gypsumworks.com
          </p>
        </div>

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

export default Testimonials;

import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  // ✅ Local state to store form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    city: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // ✅ Update the state when typing in inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Submit form data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("✅ Your message has been sent successfully!");
        // ✅ Reset form fields
        setFormData({
          name: "",
          email: "",
          mobile: "",
          city: "",
          message: "",
        });
      } else {
        alert("❌ Failed to send message. Please try again!");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      alert("⚠️ Server error! Please check your backend connection.");
    }

    setLoading(false);
  };

  return (
    <div className="contact-page-wrapper">
      {/* Contact Section */}
      <section className="contact-page">
        <h2>Contact Us</h2>
        <div className="contact-container">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-row">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-row">
              <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

<textarea
  name="message"
  placeholder="Message"
  rows="4"
  value={formData.message}
  onChange={handleChange}
  required
></textarea>


<button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "SUBMIT"}
            </button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer" id="contact">
        <p>
          <img
            src="https://img.icons8.com/ios-filled/24/FFD700/marker.png"
            alt="Location"
            className="footer-icon"
          />{" "}
          123 Gypsum Street, Kochi, Kerala, India
        </p>

        <p>
          <img
            src="https://img.icons8.com/ios-filled/24/FFD700/phone.png"
            alt="Phone"
            className="footer-icon"
          />{" "}
          +91 98765 43210 | ✉️ contact@gypsumworks.com
        </p>

        <div className="social-icons">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/ios-filled/50/ffffff/facebook-new.png"
              alt="Facebook"
            />
          </a>

          <a
            href="https://www.instagram.com/gypsum_plastering_kerala?utm_source=qr&igsh=azdkNTI3cTg3aWVy"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png"
              alt="Instagram"
            />
          </a>

          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/ios-filled/50/ffffff/youtube-play.png"
              alt="YouTube"
            />
          </a>
        </div>

        <p>&copy; 2025 GypsumWorks. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Contact;

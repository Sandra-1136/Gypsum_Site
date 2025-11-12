import React from "react";
import "./Services.css";

const services = [
  { 
    title: "False Ceiling Designs", 
    desc: "Modern POP and gypsum ceilings that enhance lighting and elevate aesthetics for homes and offices.", 
    icon: "✨", 
    link: "https://www.google.com/search?q=false+ceiling+design+ideas", 
    color: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)" 
  },
  { 
    title: "Wall Partitions", 
    desc: "Durable, lightweight, and fire-resistant gypsum partitions ideal for office and home interiors.", 
    icon: "🏢", 
    link: "https://www.google.com/search?q=gypsum+wall+partitions", 
    color: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)" 
  },
  { 
    title: "Decorative Wall Panels", 
    desc: "Add artistic texture with 3D gypsum wall panels — stylish, elegant, and customizable.", 
    icon: "🎨", 
    link: "https://www.google.com/search?q=decorative+wall+panels+interior", 
    color: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)" 
  },
  { 
    title: "Home Interiors", 
    desc: "Complete interior design services with modular concepts, color coordination, and lighting integration.", 
    icon: "🏠", 
    link: "https://www.google.com/search?q=modern+home+interior+design", 
    color: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)" 
  },
  { 
    title: "Gypsum Plaster Finishing", 
    desc: "Smooth and flawless wall plastering using eco-friendly gypsum with long-lasting durability.", 
    icon: "🧱", 
    link: "https://www.google.com/search?q=gypsum+plaster+wall+finishing", 
    color: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" 
  },
  { 
    title: "Lighting Integration", 
    desc: "Enhance interiors with concealed LED lighting and mood-based illumination setups.", 
    icon: "💡", 
    link: "https://www.google.com/search?q=ceiling+lighting+ideas", 
    color: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)" 
  },
  { 
    title: "Painting & Finishing", 
    desc: "High-quality wall paints, textures, and finishes that complement your gypsum interiors.", 
    icon: "🖌️", 
    link: "https://www.google.com/search?q=interior+painting+ideas", 
    color: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)" 
  },
  { 
    title: "Renovation & Remodeling", 
    desc: "Transform your existing spaces with smart design upgrades, partitions, and decor improvements.", 
    icon: "🔧", 
    link: "https://www.google.com/search?q=home+renovation+ideas", 
    color: "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)" 
  },
];

const Services = () => {
  return (
    <div className="page-container">
      {/* Services Section */}
      <section className="features" id="services">
        <h2 className="section-title">Our Premium Services</h2>
        <p className="section-subtitle">
          From design to installation, GypsumWorks provides complete interior and architectural solutions that redefine elegance.
        </p>

        <div className="modern-services">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="modern-card" 
              style={{ background: service.color }} 
              onClick={() => window.open(service.link, "_blank")}
            >
              <div className="modern-icon">{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.desc}</p>
              <button className="service-btn">Explore More →</button>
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
          <a href="https://www.instagram.com/gypsum_plastering_kerala" target="_blank" rel="noopener noreferrer">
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

export default Services;

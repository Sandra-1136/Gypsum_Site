import React, { useState, useEffect } from "react";
import "./Home.css";
import Certificates from "./Certificates";




const heroImages = [
  "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1400&q=80"
];

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const services = [
    { title: "False Ceiling Designs", desc: "Modern POP and gypsum ceilings that enhance lighting and aesthetics.", icon: "✨", link: "https://www.google.com/search?q=false+ceiling+design+ideas", color: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)" },
    { title: "Wall Partitions", desc: "Durable and elegant gypsum partitions for offices and homes.", icon: "🏢", link: "https://www.google.com/search?q=gypsum+wall+partitions", color: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)" },
    { title: "Decorative Wall Panels", desc: "Artistic 3D wall panels for a unique, stylish look.", icon: "🎨", link: "https://www.google.com/search?q=decorative+wall+panels+interior", color: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)" },
    { title: "Home Interiors", desc: "Complete interior solutions tailored to your style and space.", icon: "🏠", link: "https://www.google.com/search?q=modern+home+interior+design", color: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)" }
  ];

    const testimonials = [
    { name: "Anand P.", feedback: "Excellent workmanship and timely delivery. Highly recommend!" },
    { name: "Meera S.", feedback: "Beautiful design ideas and professional team." },
    { name: "Rajan K.", feedback: "GypsumWorks transformed our home interiors amazingly!" }
  ];



  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappchat = () => {
    return (
      <a
        href="https://wa.me/919876543210" // Replace with your WhatsApp number
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-help"
      >
        <img
          src="https://img.icons8.com/ios-filled/50/25D366/whatsapp.png"
          alt="WhatsApp"
          className="whatsapp-icon"
          >
        </img>
      
      
      
        <span className="whatsapp-text">Need help? Chat with us</span>
      </a>
    );
  
  };
  

  return (
    <div className="home-page">

         {/* Hero Section */}
      <section className="hero" id="home">
        <img src={heroImages[currentImage]} alt="Gypsum Design" className="hero-img" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>Elegant Gypsum & Interior Designs</h2>
          <p>Transform your space with premium gypsum ceilings, partitions, and wall décor designed to inspire elegance and comfort.</p>
          <button onClick={() => scrollToSection("services")}>Explore Our Services</button>
        </div>
      </section>

      

  

    

  {/* About Us Section */}
<section className="about-section" id="about">
  <h2>ABOUT US</h2  >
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

{/* About Us & Gypsum Explanation */}
      <section className="about-gypsum">
      

        <h3>What is Gypsum?</h3>
        <p>
          Gypsum is a natural mineral known for its excellent fire resistance,
          sound insulation, and smooth finish. It’s a sustainable choice for
          modern construction.
        </p>





        {/* Gypsum Section */}
      <section className="gypsum-section">
        <div className="gypsum-text">
          <h3>What is Gypsum Plastering?</h3>
          <p>
            Gypsum plastering is the process of applying a smooth layer of gypsum-based material to walls and ceilings.
            It provides a seamless finish, enhances interior aesthetics, improves fire resistance, and allows for creative
            designs such as false ceilings, decorative wall panels, and partitions. Gypsum plaster is lightweight, eco-friendly,
            and widely used in modern construction and interior design.
          </p>
        </div>
        <img
          src="https://www.grenzebach.com/fileadmin/Grenzebach_Group/Gips/Gipsputz_Kalzinierung/Grenzebach_Gypsum_Plaster_Header.jpg"
          alt="Gypsum Plastering"
          className="gypsum-image"
        />
      </section>

              {/* Gypsum Properties Section */}
<section className="gypsum-properties">
  <h3>Properties of Gypsum Plastering</h3>
  <div className="properties-list">
    <div className="property-box">
      <div className="property-icon"></div>
      <h4>Fire Resistant</h4>
      <p>Gypsum plaster naturally contains water in its crystalline structure. When exposed to high temperatures, it releases this water slowly as steam, which helps to slow down heat transfer and protect the underlying structure. This makes gypsum plaster an effective fire-resistant material, enhancing the safety of walls and ceilings in residential and commercial buildings.</p>
    </div>
    <div className="property-box">
      <div className="property-icon"></div>
      <h4>Eco-Friendly</h4>
      <p>Gypsum plaster naturally contains water in its crystalline structure. When exposed to high temperatures, it releases this water slowly as steam, which helps to slow down heat transfer and protect the underlying structure. This makes gypsum plaster an effective fire-resistant material, enhancing the safety of walls and ceilings in residential and commercial buildings.</p>
    </div>
    <div className="property-box">
      <div className="property-icon"></div>
      <h4>Easy Workability</h4>
      <p>Gypsum plaster is easy to mix, apply, and shape on walls and ceilings. Its smooth consistency allows for quick finishing, making construction faster and reducing labor effort.</p>
    </div>
  </div>
</section>

 <section class="why-choose" id="why">
  <h3>Why Choose Gypsum Plastering?</h3>
  <ul class="why-list">
    <li>Crack-free smooth finish</li>
    <li>No curing required, saving time and water</li>
    <li>Excellent thermal and sound insulation</li>
    <li>Environmentally friendly material</li>
    <li>Faster application and drying time</li>
    <li>Long-lasting and durable finish</li>
    <li>Lightweight, reducing structural load</li>
    <li>Perfect surface for painting and décor</li>
  </ul>
</section>
      </section>

<section className="recent-work">
  <h2>Recent Work</h2>
  <div className="video-grid">
    <div className="video-container">
      <video controls poster="poster1.jpg">
        <source src="video1.mp4" type="video/mp4" />
      </video>
    </div>
    <div className="video-container">
      <video controls poster="poster2.jpg">
        <source src="video2.mp4" type="video/mp4" />
      </video>
    </div>
  </div>
</section>


      {/* Production of Gypsum Section */}
<section className="production" id="production">
  <h3>Production of Gypsum</h3>
  <div className="production-container">
    {/* Left side text and flow chart */}
    <div className="production-text">
      <p className="production-desc">
        At <b>GypsumWorks</b>, we follow a precise and eco-friendly production process to ensure premium quality gypsum. From raw material selection to final product, each step is carefully controlled.
      </p>

      {/* Flow chart */}
      <ul className="production-flow">
        <li>Raw Material Selection</li>
        <li>Grinding & Mixing</li>
        <li>Calcination Process</li>
        <li>Packing & Quality Control</li>
      </ul>

      {/* Bottom boxes */}
      <div className="production-bottom-cards">
        <div className="production-bottom-card">
          <h4>Setting</h4>
          <p>
            The putting time in gypsum plastering in India refers to the period among mixing gypsum and water till the material starts offevolved to take form and solidify.

1. Pure gypsum paste units inside about half-hour.
2. Anhydrous gypsum pastes or pastes with impurities might also take longer than half-hour to set.
3. The setting time is important for shaping the fabric and making.
          </p>
        </div>
        <div className="production-bottom-card">
          <h4>Hardening</h4>
          <p>
            After the setting phase, hardening takes place as the gypsum plaster continues to gain electricity and solidify.

1.The gypsum molecules bond and crystallize all through the hardening section.
2. This manner ensures the plaster turns into long lasting and resilient over the years.
3. In gypsum plastering in India, proper hardening is essential for creating long-lasting, clean finishes on partitions and ceilings.
          </p>
        </div>
      </div>
    </div>

    {/* Right side image */}
    <div className="production-image">
      <img src="https://gypsum.org/wp-content/uploads/2020/12/MFG_Process.jpg" alt="Gypsum Production" />
    </div>
  </div>
</section>


      

   {/* Gypsum Advantages Section */}
<section className="gypsum-advantages">
  <h3>Advantages of Gypsum Plastering</h3>
  <div className="advantages-list">
    {[
      { icon: "✨", title: "Smooth Finish", description: "Provides a sleek, polished surface ideal for painting or wallpapering." },
      { icon: "⚡", title: "Quick Setting", description: "Sets rapidly, reducing project timelines and eliminating the need for water curing." },
      { icon: "🏋️‍♂️", title: "Lightweight", description: "Lighter than traditional plaster, reducing structural load and enhancing energy efficiency." },
      { icon: "🛡️", title: "Crack-Resistant", description: "Offers superior durability with minimal shrinkage and cracking." },
      { icon: "🌡️", title: "Thermal Insulation", description: "Enhances indoor comfort by maintaining consistent temperatures." },
      { icon: "🔇", title: "Sound Insulation", description: "Improves acoustic performance by reducing noise transmission." }
    ].map((adv, index) => (
      <div className="adv-box" key={index}>
        <div className="adv-icon">{adv.icon}</div>
        <h4>{adv.title}</h4>
        <p>{adv.description}</p>
      </div>
    ))}
  </div>
</section>

{/* Certifications */}
<section className="certificates-section">
  <Certificates />
</section>

            {/* Services Section */}
      <section className="features" id="services">
        <h3 className="section-title">OUR SERVICES</h3>
        <div className="modern-services">
          {services.map((service, i) => (
            <div key={i} className="modern-card" style={{ background: service.color }} onClick={() => window.open(service.link, "_blank")}>
              <div className="modern-icon">{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
         {/* Testimonials */}
      <section className="testimonials" id="testimonials">
        <h3>Testimonials</h3>
        <div className="testimonial-container">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <p>"{t.feedback}"</p>
              <h4>- {t.name}</h4>
            </div>
          ))}
        </div>
      </section>


      

      {/* Contact Form */}
      <section className="quote-section" id="contact">
        <div className="quote-box">
          <div className="quote-left">
            <h3>"Get a Free Quote for Expert Gypsum Plastering in India!"</h3>
          </div>

          <div className="quote-right">
            <h4>Talk to a Gypsum Expert</h4>
            <form
              className="quote-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Form Submitted!");
              }}
            >
              <div className="input-row">
                <input type="text" placeholder="Name" required />
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className="input-row">
                <input type="text" placeholder="Mobile Number" required />
                <input type="text" placeholder="City" required />
              </div>
              <textarea placeholder="Message" rows="3" required></textarea>
              <button type="submit">SUBMIT</button>
            </form>
          </div>
        </div>
      </section>
        {whatsappchat()}
              

      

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
}


 

export default Home;

import React, { useState } from "react";
import "./Gallery.css";

const Gallery = () => {
  const [selectedMedia, setSelectedMedia] = useState(null);

  // ✅ Image list
  const images = [
    "https://i.pinimg.com/736x/e4/16/97/e416970a0e5ff386e1dc713640162738.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2022/2/IY/SV/XT/2123823/modern-tv-unit-interior-design-1000x1000.jpg",
    "https://www.thespruce.com/thmb/TYnT-Y_MH1kEF6HxEgK1k8ambTs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/rsw_1968h_1313-1-10a5c1ec9b4b4bb3898ab5ab9c3d5918.jpeg",
  ];

  // ✅ Video list
  const videos = [
    {
      src: "https://videos.pexels.com/video-files/856179/856179-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    },
    {
      src: "https://videos.pexels.com/video-files/2611255/2611255-hd_1920_1080_24fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1600585154362-fb9b84f5b891?auto=format&fit=crop&w=800&q=80",
    },
    {
      src: "https://videos.pexels.com/video-files/2685323/2685323-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1615875293139-6f4d6d6a7e53?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="gallery-page-wrapper">
      <div className="gallery-page">
        <h2>Our Gallery</h2>
        <div className="gallery-container">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Gallery ${index + 1}`}
              onClick={() => setSelectedMedia({ type: "image", src: img })}
            />
          ))}
        </div>
      </div>

      {/* --- Recent Projects Section --- */}
      <section className="recent-gallery" id="recent">
        <h2>Recent Projects</h2>
        <div className="gallery-grid">
          {videos.map((vid, index) => (
            <div
              key={index}
              className="gallery-item"
              onClick={() => setSelectedMedia({ type: "video", src: vid.src })}
            >
              <video muted poster={vid.poster}>
                <source src={vid.src} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Popup Modal (Lightbox) */}
      {selectedMedia && (
        <div className="popup-overlay" onClick={() => setSelectedMedia(null)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            {selectedMedia.type === "image" ? (
              <img src={selectedMedia.src} alt="Full View" />
            ) : (
              <video src={selectedMedia.src} controls autoPlay />
            )}
            <button
              className="close-popup"
              onClick={() => setSelectedMedia(null)}
            >
              ✖
            </button>
          </div>
        </div>
      )}

      {/* --- Footer --- */}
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

export default Gallery;

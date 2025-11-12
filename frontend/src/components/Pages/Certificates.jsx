import React, { useState } from "react";
import "./Certificates.css";

const Certificates = () => {
  const certificates = [
    "https://imgv2-1-f.scribdassets.com/img/document/320419448/original/e179ce349e/1688799108?v=1",
    "https://catalog.wlimg.com/1/6112932/other-images/table-571383.jpg",
    "https://via.placeholder.com/500x600?text=Certificate+3",
    "https://via.placeholder.com/500x600?text=Certificate+4",
    "https://via.placeholder.com/500x600?text=Certificate+5",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCertificate = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % certificates.length);
  };

  const prevCertificate = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + certificates.length) % certificates.length
    );
  };

  return (
    <div className="certificates-section">
      <h2 className="cert-title">OUR CERTIFICATIONS</h2>
      <div className="cert-container">
        <button className="arrow left" onClick={prevCertificate}>
          &#10094;
        </button>

        <div className="cert-box">
          <img
            src={certificates[currentIndex]}
            alt={`Certificate ${currentIndex + 1}`}
            className="certificate-image"
          />
        </div>

        <button className="arrow right" onClick={nextCertificate}>
          &#10095;
        </button>
      </div>

      <div className="dots">
        {certificates.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Certificates;

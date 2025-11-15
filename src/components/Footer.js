import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  const iconStyle = {
    margin: "0 10px",
    color: "#FFC300", // Gold by default
    fontSize: "24px",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.color = "#A8DADC"; // Cyan hover
    e.currentTarget.style.transform = "scale(1.2)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.color = "#FFC300";
    e.currentTarget.style.transform = "scale(1)";
  };

  return (
    <footer
      style={{
        padding: "20px",
        textAlign: "center",
        marginTop: "20px",
        backgroundColor: "#1F217A", // Indigo background
        color: "#F0F0E0", // Cream text
      }}
    >
      <p>© 2025 Escaping to Books. All rights reserved.</p>
      <p>Contact: info@escapingtobooks.com | Phone: +961-71-575-206</p>

      <div style={{ marginTop: "10px" }}>
        <a
          href="https://api.whatsapp.com/send?phone=96171575206"
          target="_blank"
          rel="noopener noreferrer"
          style={iconStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://www.instagram.com/escaping_tobooks/?hl=en"
          target="_blank"
          rel="noopener noreferrer"
          style={iconStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <FaInstagram />
        </a>
      </div>
    </footer>
  );
}

export default Footer;

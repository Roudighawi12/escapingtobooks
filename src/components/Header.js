import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) => ({
    margin: "0 10px",
    textDecoration: "none",
    color: isActive ? "#FFC300" : "#F0F0E0", // Gold for active, cream for others
    fontWeight: isActive ? "bold" : "normal",
    transition: "color 0.3s",
  });

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header
      style={{
        padding: "10px 20px",
        backgroundColor: "#1F217A", // Indigo
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{ display: "flex", alignItems: "center", textDecoration: "none" }}
      >
        <img
          src="/images/image.png"
          alt="Escaping to Books"
          style={{ height: "50px", marginRight: "10px" }}
        />
        <h2 style={{ margin: 0, color: "#FFC300" }}>Escaping to Books</h2> {/* Gold */}
      </Link>

      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
          marginTop: isOpen ? "10px" : "0px",
        }}
      >
        <NavLink to="/" style={linkStyle} end>
          Home
        </NavLink>
        <NavLink to="/about" style={linkStyle}>
          About
        </NavLink>
        <NavLink to="/features" style={linkStyle}>
          Features
        </NavLink>
        <NavLink to="/contact" style={linkStyle}>
          Contact
        </NavLink>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "#FFC300",
          fontSize: "24px",
          cursor: "pointer",
        }}
      >
        ☰
      </button>
    </header>
  );
}

export default Header;

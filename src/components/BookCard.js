import React from "react";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "10px",
    margin: "10px",
    width: "200px",
    textAlign: "center",
    backgroundColor: "#F0F0E0", // Cream background
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const imgStyle = {
    marginBottom: "10px",
    borderRadius: "5px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#FFC300", // Gold
    color: "#1F217A", // Indigo text
    border: "none",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textDecoration: "none",
    display: "inline-block",
    marginTop: "10px",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "none";
  };

  const handleButtonHover = (e) => {
    e.currentTarget.style.backgroundColor = "#A8DADC"; // Cyan hover
  };

  const handleButtonLeave = (e) => {
    e.currentTarget.style.backgroundColor = "#FFC300"; // Back to Gold
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img src={book.image} alt={book.title} width="150" style={imgStyle} />
      <h3 style={{ color: "#1F217A" }}>{book.title}</h3>
      <p style={{ color: "#333333" }}>By {book.author}</p>
      <p style={{ color: "#1F217A", fontWeight: "bold" }}>${book.price}</p>

      <Link
        to={`/books/${book.id}`}
        style={buttonStyle}
        onMouseEnter={handleButtonHover}
        onMouseLeave={handleButtonLeave}
      >
        View Details
      </Link>
    </div>
  );
}

export default BookCard;

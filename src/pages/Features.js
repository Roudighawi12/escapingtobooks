import React from "react";

function Features() {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ color: "#1F217A", marginBottom: "15px" }}>Features</h1>
      <p style={{ color: "#333333", marginBottom: "20px" }}>
        Escaping to Books provides a seamless online bookstore experience with the following features:
      </p>

      <ul style={{ color: "#333333", listStyleType: "disc", paddingLeft: "20px" }}>
        <li style={{ marginBottom: "10px" }}>
          <strong style={{ color: "#FFC300" }}>Browse & Search:</strong> Easily find books by title, author, or category.
        </li>
        <li style={{ marginBottom: "10px" }}>
          <strong style={{ color: "#FFC300" }}>Book Details:</strong> View detailed descriptions, prices, and categories.
        </li>
        <li style={{ marginBottom: "10px" }}>
          <strong style={{ color: "#FFC300" }}>Responsive Design:</strong> Works perfectly on desktop, tablet, and mobile devices.
        </li>
        <li style={{ marginBottom: "10px" }}>
          <strong style={{ color: "#FFC300" }}>Interactive UI:</strong> Engaging buttons, hover effects, and intuitive navigation.
        </li>
        <li style={{ marginBottom: "10px" }}>
          <strong style={{ color: "#FFC300" }}>Contact Form:</strong> Easily get in touch with the bookstore team.
        </li>
      </ul>
    </div>
  );
}

export default Features;

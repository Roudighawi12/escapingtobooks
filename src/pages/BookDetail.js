import React from "react";
import { useParams, Link } from "react-router-dom";
import { books } from "../data/books";

function BookDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <p>Book not found!</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <Link to="/" style={{ color: "#1F217A", textDecoration: "none", marginBottom: "20px", display: "inline-block" }}>
        &larr; Back to Home
      </Link>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
          backgroundColor: "#F0F0E0", // Cream background for content
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        {/* Book Image */}
        <img
          src={book.image}
          alt={book.title}
          style={{ width: "250px", borderRadius: "10px", flexShrink: 0 }}
        />

        {/* Book Details */}
        <div style={{ flex: 1 }}>
          <h2 style={{ color: "#1F217A", marginBottom: "10px" }}>{book.title}</h2>
          <p style={{ color: "#333333", fontSize: "18px", marginBottom: "5px" }}>
            Author: {book.author}
          </p>
          <p style={{ color: "#333333", fontSize: "18px", marginBottom: "15px" }}>
            Price: ${book.price}
          </p>
          <p style={{ color: "#333333", lineHeight: "1.6", marginBottom: "20px" }}>
            {book.description || "No description available."}
          </p>

          {/* Add to Cart Button */}
          <button
            style={{
              padding: "12px 25px",
              backgroundColor: "#FFC300", // Gold CTA
              color: "#1F217A",
              border: "none",
              borderRadius: "5px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A8DADC")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FFC300")}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;

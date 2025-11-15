import React, { useState } from "react";
import { books } from "../data/books";
import BookList from "../components/BookList";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(books.map((book) => book.category))];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ color: "#1F217A", marginBottom: "15px" }}>
        Welcome to Escaping to Books
      </h1>
      <p style={{ color: "#333333", marginBottom: "25px", fontSize: "18px" }}>
        Browse your favorite books and escape into a new world of adventure, knowledge, and imagination!
      </p>

      {/* Search & Category Filter */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #D3D3D3",
            fontSize: "16px",
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #D3D3D3",
            minWidth: "150px",
            fontSize: "16px",
          }}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Book List */}
      <BookList books={filteredBooks} />
    </div>
  );
}

export default Home;

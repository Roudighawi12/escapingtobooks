// src/components/BookList.js
import React from "react";
import BookCard from "./BookCard";

function BookList({ books }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", // slightly larger min width
        gap: "20px",
        padding: "10px", // spacing from edges
      }}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;

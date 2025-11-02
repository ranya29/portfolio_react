import React from "react";
import "../style/Search.css";

export default function SearchBar() {
  return (
    <div className="search-container">
      <form className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="Entrez une ville"
        />
        <button className="search-button" type="button">
          OK
        </button>
      </form>
    </div>
  );
}

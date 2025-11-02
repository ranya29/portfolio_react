import React, { useState } from "react";
import "../style/Header.css";

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <header className={darkMode ? "dark-header" : "light-header"}>
      <h1 className="header-title">🌞 My Weather App</h1>
      <span className="header-date">{today}</span>
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️" : "🌙"}
      </button>
    </header>
  );
}

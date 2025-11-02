import React from "react";
import "../style/About.css";

export default function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">À propos de WeatherNow</h1>
      <p className="about-text">
        WeatherNow est une application météo simple et rapide qui affiche la température,
        les prévisions et les conditions actuelles pour n’importe quelle ville dans le monde.
      </p>
    </div>
  );
}

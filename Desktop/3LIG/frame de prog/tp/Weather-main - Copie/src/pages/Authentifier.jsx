import React, { useState } from "react";
import "../style/Authetifier.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Exemple simple d'authentification (à remplacer par une vraie API)
    if (email === "admin@weathernow.com" && password === "1234") {
      alert("Connexion réussie ✅");
      window.location.href = "/"; // redirige vers la page d'accueil
    } else {
      alert("Email ou mot de passe incorrect ❌");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <img src="/assets/weather-icon.png" alt="Logo WeatherNow" className="login-logo" />

        <h2 className="login-title">Se connecter à WeatherNow</h2>

        <div className="login-inputs">
          <input
            type="email"
            placeholder="Adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="login-btn">Connexion</button>

        <p className="login-footer">
          Pas encore de compte ? <a href="#">S'inscrire</a>
        </p>
      </form>
    </div>
  );
}

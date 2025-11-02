import React from "react";
import { NavLink } from "react-router-dom";
import "../style/NavBar.css";

export default function NavBar() {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/weather" className={({ isActive }) => (isActive ? "active" : "")}>
            Météo
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
            À propos
          </NavLink>
        </li>
        <li>
          <NavLink to="/auth" className={({ isActive }) => (isActive ? "active" : "")}>
            S’authentifier
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

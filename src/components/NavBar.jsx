import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();
// in case le user clique sur deconnecté
  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  if (!isLoggedIn) return null; // navbar invisible si pas connecté

  return (
    <nav className="navbar">
      <div className="navbar-logo">Mon Portfolio</div>
      <ul className="navbar-links">
        <li>
          <Link to="/home">Accueil</Link>
        </li>
        <li>
          <Link to="/projects">Projets</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <button onClick={handleLogout} className="logout-btn">
            Déconnexion
          </button>
        </li>
      </ul>
    </nav>
  );
}

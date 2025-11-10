import React from "react";
import { useNavigate } from "react-router-dom";
import profil from "../assets/profil1.jpeg";
import "../styles/Home.css";

export default function Home({ userName }) {
  const navigate = useNavigate();

  const goToProjects = () => {
    navigate("/projects");
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-text-block">
          <h2 className="intro-title">Salut!</h2>
          <h1 className="intro-name">
            Je suis <span className="highlight">{userName}</span>
          </h1>
          <h3 className="intro-job">
            Étudiante en <span className="highlight2">3 éme année Inforamtique de Gestion</span>
          </h3>

          <p className="intro-desc">
            Passionnée par la création d’expériences web modernes et intuitives,
            avec une spécialisation en <strong>Business Intelligence</strong>.
          </p>

          <button className="btn-projects" onClick={goToProjects}>
            Voir mes projets
          </button>
        </div>

        <div className="home-image-circle">
          <img src={profil} alt="Profil" className="home-photo" />
        </div>
      </div>
    </div>
  );
}

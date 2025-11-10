import React from "react";
import "../styles/ProjectModal.css";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <h2>{project.title}</h2>
        <p>{project.description}</p>

        {project.tech && (
          <div>
            <h4>Technologies utilisées :</h4>
            <ul>
              {project.tech.map((t, index) => (
                <li key={index}>{t}</li>
              ))}
            </ul>
          </div>
        )}

        {/* On supprime l'affichage des images */}
      </div>
    </div>
  );
}

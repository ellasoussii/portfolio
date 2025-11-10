import React from "react";
import "../styles/ProjectCard.css";

export default function ProjectCard({ project, onClick }) {
  const projectImage = project.images && project.images.length > 0 ? project.images[0] : null;

  return (
    <div className="project-card" onClick={onClick}>
      {projectImage && (
        <div className="project-image-container">
          <img src={projectImage} alt={project.title} />
        </div>
      )}
      <h3>{project.title}</h3>
      <p>{project.short}</p>
      <span className="btn-details">Voir détails</span>
    </div>
  );
}

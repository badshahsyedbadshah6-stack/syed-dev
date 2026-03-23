import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-header">
        <h3>{project.name}</h3>
        <span className={`status-badge status-${project.status}`}>
          {project.status}
        </span>
      </div>
      
      <div className="project-details">
        <p className="project-url">{project.figmaUrl}</p>
        <div className="project-languages">
          <span>Languages: </span>
          {project.languages.join(', ')}
        </div>
      </div>
      
      <div className="project-actions">
        <button className="view-btn">View</button>
        <button className="edit-btn">Edit</button>
        <button className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default ProjectCard;

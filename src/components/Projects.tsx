import React from "react";
import { portfolioData } from "../data/portfolioData";

export const Projects: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <section className="work" id="work">
      <h2 className="heading">
        <i className="fas fa-laptop-code" aria-hidden="true"></i> Projects <span>Made</span>
      </h2>

      <div className="box-container">
        {projects.map((project) => (
          <div className="box tilt" key={project.id}>
            <div className="img-container">
              <img
                draggable="false"
                src={project.image}
                alt={`${project.title} Interface Preview`}
              />
            </div>

            <div className="content">
              <div className="tag">
                <h3>{project.title}</h3>
                <span className="badge">{project.status}</span>
              </div>

              <div className="desc">
                <p>{project.description}</p>

                <strong>Key Highlights:</strong>
                <ul className="features">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx}>{feature}</li>
                  ))}
                </ul>

                <div className="tech-stack">
                  <strong>Tech Stack:</strong>
                  <div className="tag-cloud">
                    {project.techStack.frontend?.map((tech, tIdx) => (
                      <span className="tech-pill" key={`fe-${tIdx}`}>
                        {tech}
                      </span>
                    ))}
                    {project.techStack.backend?.map((tech, tIdx) => (
                      <span className="tech-pill" key={`be-${tIdx}`}>
                        {tech}
                      </span>
                    ))}
                    {project.techStack.database?.map((tech, tIdx) => (
                      <span className="tech-pill" key={`db-${tIdx}`}>
                        {tech}
                      </span>
                    ))}
                    {project.techStack.tools?.map((tech, tIdx) => (
                      <span className="tech-pill" key={`tool-${tIdx}`}>
                        {tech}
                      </span>
                    ))}
                    {project.techStack.architecture?.map((tech, tIdx) => (
                      <span className="tech-pill" key={`arch-${tIdx}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="btns">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      className="btn"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <i className="fas fa-eye" aria-hidden="true"></i> Live Demo
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      className="btn"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View code repository for ${project.title}`}
                    >
                      Code <i className="fas fa-code" aria-hidden="true"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

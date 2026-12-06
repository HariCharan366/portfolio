import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";

export const Projects: React.FC = () => {
  const { projects } = portfolioData;
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  const markMissing = (src: string) => {
    setMissingImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <section className="projects" id="projects">
      <h2 className="heading">
        <i className="fas fa-laptop-code" aria-hidden="true"></i> Featured <span>Projects</span>
      </h2>

      <div className="box-container">
        {projects.map((project) => (
          <div className="box tilt" key={project.id}>
            {project.images && project.images.length > 0 ? (
              <div className="img-container img-container--dual">
                {project.images.map((shot) => (
                  <div className="img-slot" key={shot.src}>
                    {!missingImages[shot.src] ? (
                      <>
                        <img
                          draggable="false"
                          src={shot.src}
                          alt={shot.alt}
                          width={688}
                          height={768}
                          loading="lazy"
                          onError={() => markMissing(shot.src)}
                        />
                        {shot.label && <span className="img-slot-label">{shot.label}</span>}
                      </>
                    ) : (
                      <div className="img-placeholder">
                        <i className="fas fa-image" aria-hidden="true"></i>
                        <span className="img-placeholder-title">{shot.label || shot.alt}</span>
                        <code>{`public${shot.src}`}</code>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="img-container">
                <img
                  draggable="false"
                  src={project.image}
                  alt={`${project.title} Interface Preview`}
                  width={1376}
                  height={768}
                  loading="lazy"
                />
              </div>
            )}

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
                    {Object.entries(project.techStack).flatMap(([category, techs]) =>
                      (techs ?? []).map((tech, tIdx) => (
                        <span className="tech-pill" key={`${category}-${tIdx}`}>
                          {tech}
                        </span>
                      ))
                    )}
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

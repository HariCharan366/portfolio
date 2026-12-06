import React from "react";
import { portfolioData } from "../data/portfolioData";
import { ParticlesCanvas } from "./ParticlesCanvas";

export const Hero: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <section className="home" id="home">
      <ParticlesCanvas />

      <div className="content">
        <h2>
          Hi There,<br />
          I'm {personal.compactName}<br />
          <span>{personal.fullName.replace(personal.compactName, "").trim()}</span>
        </h2>

        <p className="title-role">
          {personal.roleLine} | <span>{personal.tagline}</span>
        </p>

        <p className="intro-text">{personal.intro}</p>

        <div className="btn-wrap">
          <a href="#about" className="btn" aria-label="Learn more about me">
            <span>About Me</span>
            <i className="fas fa-arrow-circle-down" aria-hidden="true"></i>
          </a>

          <a href="#projects" className="btn-secondary" aria-label="View my projects">
            <span>View Projects</span>
            <i className="fas fa-laptop-code" aria-hidden="true"></i>
          </a>

          <a
            href={personal.resumeUrl}
            download="Hari_Charan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            aria-label="Download Resume PDF"
          >
            <span>Download Resume</span>
            <i className="fas fa-file-download" aria-hidden="true"></i>
          </a>
        </div>

        <div className="socials">
          <ul className="social-icons">
            <li>
              <a
                className="linkedin"
                aria-label="LinkedIn"
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a
                className="github"
                aria-label="GitHub"
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-github" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a
                className="email-icon"
                aria-label="Email"
                href={`mailto:${personal.email}`}
              >
                <i className="fas fa-envelope" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a
                className="telegram"
                aria-label="Telegram"
                href={personal.telegram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-telegram-plane" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="image">
        <img
          draggable="false"
          className="hero-img"
          src={personal.heroImage}
          alt={personal.fullName}
          width={800}
          height={1170}
        />
      </div>
    </section>
  );
};

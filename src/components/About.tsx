import React from "react";
import { portfolioData } from "../data/portfolioData";

export const About: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <section className="about" id="about">
      <h2 className="heading">
        <i className="fas fa-user-alt" aria-hidden="true"></i> About <span>Me</span>
      </h2>

      <div className="row">
        <div className="image">
          <div className="about-photo-wrapper">
            <img
              draggable="false"
              src={personal.aboutImage}
              alt={personal.fullName}
              className="about-profile-img"
              width={800}
              height={1263}
              loading="lazy"
            />
          </div>
        </div>

        <div className="content">
          <h3>I'm {personal.compactName}</h3>
          <span className="tag">{personal.title}</span>

          {personal.aboutBio.map((paragraph, index) => (
            <p key={index} className="bio-text">
              {paragraph}
            </p>
          ))}

          <div className="box-container">
            <div className="box">
              <p>
                <span>focus : </span> {personal.roleLine}
              </p>
              <p>
                <span>branch : </span> {personal.branch}
              </p>
            </div>
            <div className="box">
              <p>
                <span>college : </span> {personal.college}
              </p>
              <p>
                <span>degree : </span> B.Tech CSE (2025 – 2029)
              </p>
            </div>
          </div>

          <div className="resumebtn">
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              aria-label="View Resume PDF"
            >
              <span>Resume</span>
              <i className="fas fa-chevron-right" aria-hidden="true"></i>
            </a>

            <a href="#contact" className="btn-secondary" style={{ padding: "1.5rem 2.8rem" }}>
              <span>Get In Touch</span>
              <i className="fas fa-envelope" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

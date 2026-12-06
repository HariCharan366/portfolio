import React from "react";
import { portfolioData } from "../data/portfolioData";

export const Footer: React.FC = () => {
  const { personal, navigation } = portfolioData;

  return (
    <footer className="footer">
      <div className="box-container">
        <div className="box">
          <h3>{personal.fullName} Portfolio</h3>
          <p>
            Thank you for visiting my personal portfolio website. Connect with me over socials or reach out directly.
          </p>
          <p style={{ marginTop: "1rem", color: "#ffae00", fontWeight: 700 }}>
            Keep Rising 🚀
          </p>
        </div>

        <div className="box">
          <h3>Quick Links</h3>
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="quick-link">
              <i className="fas fa-chevron-circle-right" aria-hidden="true"></i>{" "}
              {item.label}
            </a>
          ))}
        </div>

        <div className="box">
          <h3>Contact Info</h3>
          <p>
            <i className="fas fa-phone" aria-hidden="true"></i> {personal.phone}
          </p>
          <p>
            <i className="fas fa-envelope" aria-hidden="true"></i> {personal.email}
          </p>
          <p>
            <i className="fas fa-university" aria-hidden="true"></i> {personal.college}
          </p>
          <p>
            <i className="fas fa-map-marked-alt" aria-hidden="true"></i> {personal.location}
          </p>

          <div className="share">
            <a
              href={personal.linkedin}
              className="fab fa-linkedin"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            ></a>
            <a
              href={personal.github}
              className="fab fa-github"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            ></a>
            <a
              href={`mailto:${personal.email}`}
              className="fas fa-envelope"
              aria-label="Mail"
            ></a>
            <a
              href={personal.telegram}
              className="fab fa-telegram-plane"
              aria-label="Telegram"
              target="_blank"
              rel="noopener noreferrer"
            ></a>
          </div>
        </div>
      </div>

      <div className="credit">
        Designed with <i className="fa fa-heart heart-icon" aria-hidden="true"></i> by{" "}
        <a href="#home">{personal.fullName}</a>
      </div>
    </footer>
  );
};

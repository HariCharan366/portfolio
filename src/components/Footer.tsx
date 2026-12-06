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
            Thank you for visiting my personal portfolio website. Explore my projects or get in touch via the contact section above.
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
          <h3>Connect</h3>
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
        Designed &amp; built by <a href="#home">{personal.compactName}</a>
      </div>
    </footer>
  );
};

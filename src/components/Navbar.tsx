import React, { useState, useEffect } from "react";
import { portfolioData } from "../data/portfolioData";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const sections = portfolioData.navigation.map((item) => item.href.replace("#", ""));

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <a href="#home" className="logo" onClick={closeMenu} aria-label="Hari Charan Portfolio Home">
        <img
          src="/assets/images/logo.webp"
          alt="Hari Charan Logo"
          className="site-logo"
          width={42}
          height={42}
        />
        <span>{portfolioData.personal.compactName}</span>
      </a>

      <button
        id="menu"
        className={`fas ${isOpen ? "fa-times" : "fa-bars"}`}
        onClick={toggleMenu}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
      ></button>

      <nav className={`navbar ${isOpen ? "nav-toggle" : ""}`} aria-label="Main Navigation">
        <ul>
          {portfolioData.navigation.map((item) => {
            const sectionTarget = item.href.replace("#", "");
            const isActive = activeSection === sectionTarget;

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={isActive ? "active" : ""}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

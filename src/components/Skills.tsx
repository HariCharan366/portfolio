import React from "react";
import { portfolioData } from "../data/portfolioData";

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section className="skills" id="skills">
      <h2 className="heading">
        <i className="fas fa-laptop-code" aria-hidden="true"></i> Skills & <span>Abilities</span>
      </h2>

      <div className="container">
        <div className="row" id="skillsContainer">
          {skills.categories.map((cat, idx) => (
            <div className="skills-category" key={idx}>
              <h3>
                <i
                  className="fas fa-code"
                  style={{ fontSize: "1.8rem", color: "#2506ad" }}
                ></i>
                {cat.category}
              </h3>

              <ul>
                {cat.skills.map((skill, sIdx) => (
                  <li key={sIdx}>
                    <b>{skill}</b>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

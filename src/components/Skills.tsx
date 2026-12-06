import React from "react";
import { Brain, Code, Database, Globe, Users, Wrench, type LucideIcon } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  code: Code,
  globe: Globe,
  database: Database,
  wrench: Wrench,
  brain: Brain,
  users: Users
};

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section className="skills" id="skills">
      <h2 className="heading">
        <i className="fas fa-laptop-code" aria-hidden="true"></i> Skills &amp; <span>Abilities</span>
      </h2>

      <div className="container">
        <div className="row" id="skillsContainer">
          {skills.categories.map((cat, idx) => {
            const IconComponent = CATEGORY_ICONS[cat.icon ?? "code"] ?? Code;

            return (
              <div className="skills-category" key={idx}>
                <h3>
                  <IconComponent size={20} strokeWidth={2.2} color="#2506ad" aria-hidden="true" />
                  <span>{cat.category}</span>
                </h3>

                <ul>
                  {cat.skills.map((skill, sIdx) => (
                    <li key={sIdx}>
                      <b>{skill}</b>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

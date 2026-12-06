import React from "react";
import { portfolioData } from "../data/portfolioData";

export const Education: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section className="education" id="education">
      <h2 className="heading">
        <i className="fas fa-graduation-cap" aria-hidden="true"></i> My <span>Education</span>
      </h2>

      <p className="qoute">
        "Education is not the learning of facts, but the training of the mind to think."
      </p>

      <div className="box-container">
        {education.map((item, index) => (
          <div className="box" key={index}>
            <div className={item.imageFit === "cover" ? "image image--cover" : "image"}>
              <img
                draggable="false"
                src={item.image}
                alt={`${item.institution}`}
                width={item.imageWidth}
                height={item.imageHeight}
                loading="lazy"
              />
            </div>
            <div className="content">
              <h3>{item.degree}</h3>
              <p>
                <b>{item.institution}</b> — {item.location}
              </p>
              <h4>{item.timeline}</h4>
              <p>
                <b>GPA:</b> {item.gpa}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

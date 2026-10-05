import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  const { aboutSection } = portfolioData;

  return (
    <section className="details board-section" id="about">
      <div className="route route-detail" aria-hidden="true"></div>

      <article className="about-block component">
        <p className="eyebrow">{aboutSection.moduleTag}</p>
        <h2>{aboutSection.heading}</h2>
        <p className="lead">{aboutSection.lead}</p>
        <a
          className="linkedin-link"
          href={aboutSection.linkedinUrl}
          target="_blank"
          rel="noreferrer"
        >
          {aboutSection.linkedinText} <span aria-hidden="true">↗</span>
        </a>
      </article>

      <div className="data-grid">
        <article className="data-block">
          <p className="eyebrow">{aboutSection.education.tag}</p>
          <h3>{aboutSection.education.degree}</h3>
          <p>
            {aboutSection.education.institution}
            <br />
            {aboutSection.education.timeline}
          </p>
        </article>

        <article className="data-block skills-block">
          <p className="eyebrow">{aboutSection.skills.tag}</p>
          <h3>{aboutSection.skills.title}</h3>
          <div className="skill-groups">
            {aboutSection.skills.groups.map((group) => (
              <div key={group.category}>
                <span>{group.category}</span>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Projects() {
  const { projectsSection } = portfolioData;

  return (
    <section
      className="projects board-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <p className="eyebrow">{projectsSection.moduleTag}</p>
        <h2 id="projects-title">{projectsSection.title}</h2>
        <p>{projectsSection.subtitle}</p>
      </div>

      <div className="chip" aria-label="Project portfolio">
        <div className="chip-core">
          <span>
            PROJECT
            <br />
            IC
          </span>
          <small>{projectsSection.chipCoreMeta}</small>
        </div>

        {projectsSection.ports.map((port) => (
          <article
            key={port.id}
            className={`project-port port-${parseInt(port.id, 10)}`}
          >
            <span className="port-number">{port.id}</span>
            <div>
              <h3>{port.title}</h3>
              <p>{port.description}</p>
              <a
                href={port.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${port.title} source code`}
              >
                {port.linkText} <span aria-hidden="true">↗</span>
              </a>
            </div>
            {port.status && <span className="active-tag">{port.status}</span>}
          </article>
        ))}
      </div>
    </section>
  );
}

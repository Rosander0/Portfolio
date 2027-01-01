import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Projects() {
  const { projectsSection } = portfolioData;
  const chipTitleLines = projectsSection.chipCoreTitle.split("\n");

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
            {chipTitleLines.map((line, idx) => (
              <React.Fragment key={line}>
                {idx > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </span>
          <small>{projectsSection.chipCoreMeta}</small>
        </div>

        {projectsSection.ports.map((port) => (
          <article
            key={port.id}
            className={`project-port port-${parseInt(port.id, 10)}`}
          >
            <span className="port-number">{port.id}</span>
            <div className="port-body">
              <h3>{port.title}</h3>
              {port.stack && <p className="port-stack">{port.stack}</p>}
              <p className="port-desc">{port.description}</p>
              <div className="port-links">
                {port.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${port.title} — ${link.label}`}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
            {port.status && <span className="active-tag">{port.status}</span>}
          </article>
        ))}
      </div>
    </section>
  );
}

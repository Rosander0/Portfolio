import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function OpenSource() {
  const { openSourceSection } = portfolioData;

  return (
    <section
      className="opensource board-section"
      id="open-source"
      aria-labelledby="opensource-title"
    >
      <div className="section-heading">
        <p className="eyebrow">{openSourceSection.moduleTag}</p>
        <h2 id="opensource-title">{openSourceSection.title}</h2>
        <p>{openSourceSection.subtitle}</p>
      </div>

      <div className="oss-grid">
        {openSourceSection.entries.map((entry) => (
          <article key={entry.id} className="oss-card component">
            <div className="oss-header">
              <div>
                <p className="eyebrow">{entry.id}</p>
                <h3>{entry.repo}</h3>
              </div>
              <span className="oss-badge">{entry.badge}</span>
            </div>

            <p className="oss-summary">{entry.summary}</p>

            <div className="oss-highlights">
              {entry.highlights.map((item) => (
                <div key={item.category}>
                  <span>{item.category}</span>
                  <p>{item.items}</p>
                </div>
              ))}
            </div>

            <div className="oss-links">
              {entry.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

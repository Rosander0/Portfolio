import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Hero() {
  const { profile } = portfolioData;

  return (
    <section className="hero board-section" id="top">
      <div className="route route-hero" aria-hidden="true"></div>
      <p className="eyebrow">
        <span className="status-dot"></span> {profile.systemProfile}
      </p>

      <div className="hero-grid">
        <div>
          <p className="pin-label">{profile.rolePin}</p>
          <h1>
            {profile.titleLine1}
            <br />
            <em>{profile.titleEm}</em>
            <br />
            {profile.titleLine2}
          </h1>
        </div>

        <div className="hero-card component">
          <span className="component-corner corner-a"></span>
          <span className="component-corner corner-b"></span>
          <p className="meta-label">{profile.nodeLabel}</p>
          <p>
            {profile.institution}
            <br />
            {profile.degree}
            <br />
            {profile.graduation}
          </p>
          <span className="card-code">{profile.cardCode}</span>
        </div>
      </div>

      <a className="scroll-cue" href="#projects">
        {profile.scrollCue} <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

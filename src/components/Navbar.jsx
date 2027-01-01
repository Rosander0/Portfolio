import React from "react";

export default function Navbar() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header-wrapper">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Vraj Prajapati, home">
            <span className="brand-mark" aria-hidden="true">
              VP
            </span>
            <span className="brand-name">Vraj Prajapati</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#projects">Projects</a>
            <a href="#open-source">Open Source</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
      </div>
    </>
  );
}

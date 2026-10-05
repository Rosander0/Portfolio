import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Footer() {
  const { contactSection } = portfolioData;

  return (
    <footer className="footer" id="contact">
      <div>
        <p className="eyebrow">
          <span className="status-dot"></span> {contactSection.moduleTag}
        </p>
        <h2>{contactSection.heading}</h2>
      </div>

      <div className="contact-links">
        {contactSection.contacts.map((item) => (
          <a
            key={item.type}
            href={item.href}
            className="contact-item"
            target={item.isExternal ? "_blank" : undefined}
            rel={item.isExternal ? "noreferrer" : undefined}
          >
            <span>{item.type}</span>
            {item.display}
          </a>
        ))}
      </div>

      <p className="footer-code">{contactSection.boardRev}</p>
    </footer>
  );
}

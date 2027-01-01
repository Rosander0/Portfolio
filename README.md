<div align="center">
  <img src="public/favicon.svg" alt="Portfolio mark" width="48" height="48" />
  <h1>Portfolio — Vraj Prajapati</h1>
  <p><strong>Circuit-board inspired developer portfolio built with React 19 and Vite.</strong><br/>Presents projects, open-source contributions, education, and technical skills as modular hardware blocks (<code>U01</code>–<code>U05</code>) driven by a single data file.</p>

  <p>
    <a href="https://rosander.runs-on.dev/"><img src="https://img.shields.io/badge/Live_Site-rosander.runs--on.dev-0F766E?style=flat-square" alt="Live Site" /></a>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Linter-Oxlint-171717?style=flat-square" alt="Oxlint" />
  </p>

  <p>
    <a href="https://rosander.runs-on.dev/">Live Site</a> ·
    <a href="#preview">Preview</a> ·
    <a href="#highlights">Highlights</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#project-layout">Project Layout</a>
  </p>
</div>

---

## Preview

<p align="center">
  <img src="public/preview.png" alt="Vraj Prajapati Portfolio preview" width="840" />
</p>

---

## Highlights

- **Modular PCB Aesthetic:** Organized into five addressed board sections — `U01` Hero &amp; System Profile, `U02` 4-Port Project IC Socket, `U03` Open Source Contributions, `U04` About / Education / Skills, and `U05` Contact Channels — with a subtle board-power-up mount transition (`requestAnimationFrame` in [`src/App.jsx`](src/App.jsx)).
- **Single-File Content Config:** Every project port, skill group, education block, and contact link lives in [`src/data/portfolioData.js`](src/data/portfolioData.js) so updates require zero component edits.
- **Lean, Accessible Frontend:** Zero heavy UI libraries — pure React 19, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, Open Graph metadata, and fast static CSS (`Inter` + `Space Grotesk`).
- **Fast Tooling:** Built with Vite 8 and linted with Oxlint (`react/rules-of-hooks` + `oxc`).

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20` and **npm**

### Local Development

```bash
git clone https://github.com/Rosander0/Portfolio.git
cd Portfolio
npm install
npm run dev
```

### Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production static bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

---

## Project Layout

| Path | Responsibility |
| :--- | :--- |
| `index.html` | Document shell, Open Graph tags, Google Fonts (`Inter`, `Space Grotesk`) |
| `src/App.jsx` | Root layout and board-mount transition |
| `src/components/` | Modular UI sections: `Navbar.jsx`, `Hero.jsx`, `Projects.jsx`, `OpenSource.jsx`, `About.jsx`, `Footer.jsx` |
| `src/data/portfolioData.js` | Single source of truth for profile, featured project ports, open-source contributions, skills, and contacts |
| `src/index.css` | PCB-themed design tokens, layout grid, and responsive rules |
| `public/` | Static favicon (`favicon.svg`) and social preview (`preview.png`) |
| `.oxlintrc.json`, `vite.config.js` | Oxlint and Vite build configuration |

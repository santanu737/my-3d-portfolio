<div align="center">

# Santanu Mondal

### AI & Machine Learning Student · Portfolio

An interactive portfolio for my work in AI/ML, software projects, and modern
web experiences — built with React, Vite, and Three.js.

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![CI](https://github.com/santanu737/my-3d-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/santanu737/my-3d-portfolio/actions/workflows/ci.yml)

**[Source code](https://github.com/santanu737/my-3d-portfolio) · Deployed on Netlify**

</div>

---

## About

This is the source for my personal portfolio. It brings together my background,
skills, certifications, projects, and contact links in a responsive single-page
experience with a persistent 3D scene.

The page pairs flat, accessible HTML sections with a Three.js background. The
hero's section accordion links visitors directly to the portfolio sections.

## Highlights

- Scroll-synchronized 3D scene built with React Three Fiber and Three.js.
- Interactive hero accordion for navigating the page.
- Projects with descriptions, highlights, screenshots, and verified links.
- Resume download, profile photo, certifications, experience, and education.
- Reduced-motion support and a lighter mobile rendering mode.
- Static fallback when WebGL is unavailable or motion should be reduced.
- Responsive layout and keyboard-visible focus styles.

## Projects

| Project | Details |
| --- | --- |
| AI Agent for Email Reply Automation | Email classification and context-aware reply drafts with human review. |
| Birthday Wish Maker | Create and share personalized birthday wishes; [live app](https://birthday-wishmaker.netlify.app). |
| House Price Prediction Model | Regression workflow with data cleaning and feature engineering. |
| Campus Electricity Forecasting | Time-series electricity consumption forecasting; [source](https://github.com/santanu737/smart-energy-analytics). |

### Project screenshots

<p align="center">
  <img src="public/images/projects/email-reply-review.png" alt="AI-generated email reply draft awaiting review" width="44%" />
  &nbsp;&nbsp;
  <img src="public/images/projects/email-reply-gmail.png" alt="Email thread showing the drafted reply" width="44%" />
</p>

## Technology

- **UI:** React 19, JavaScript, CSS
- **Build:** Vite
- **3D:** Three.js, React Three Fiber, Drei, postprocessing
- **Motion and scroll:** GSAP, ScrollTrigger, Lenis
- **State:** Zustand

## Run locally

Requirements: Node.js 22 or later and npm.

```bash
git clone https://github.com/santanu737/my-3d-portfolio.git
cd my-3d-portfolio
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Quality checks

```bash
npm run lint
npm run build
```

The production build is written to `dist/`. Netlify deployment uses
`npm run build` as the build command and `dist` as the publish directory.

## Project structure

```text
src/
├── components/
│   ├── canvas/   # Three.js and React Three Fiber scene
│   └── ui/       # HTML sections and interface components
├── data/         # Portfolio content
├── hooks/        # Scroll, device, and motion preferences
└── store/        # Shared scene and scroll state
public/           # Static assets, resume, and project screenshots
```

## Content and contributions

Portfolio content is maintained in [`src/data/portfolio.js`](src/data/portfolio.js).
Personal details, project links, and results should only be added when verified.
See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and contribution guidance.

To report a security issue privately, follow [SECURITY.md](SECURITY.md).

---

<div align="center">

Designed and built by **Santanu Mondal**

</div>

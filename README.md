<div align="center">

<table>
  <tr>
    <td align="center" width="30%">
      <img src="public/profile.png" alt="Santanu Mondal" width="220" />
    </td>
    <td align="left" width="70%">
      <h1>Santanu Mondal</h1>
      <h3>AI &amp; Machine Learning Student · Aspiring ML Engineer</h3>
      <p>Building practical, real-world solutions through machine learning and software.</p>
      <p><a href="https://santanu-mondal-portfolio.netlify.app/">Explore my portfolio</a></p>
    </td>
  </tr>
</table>

An interactive, scroll-driven portfolio bringing together practical projects,
learning milestones, and a custom Three.js scene.

[![Live portfolio](https://img.shields.io/badge/Live%20Portfolio-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://santanu-mondal-portfolio.netlify.app/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![CI](https://github.com/santanu737/my-3d-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/santanu737/my-3d-portfolio/actions/workflows/ci.yml)

[Live site](https://santanu-mondal-portfolio.netlify.app/) ·
[GitHub](https://github.com/santanu737) ·
[LinkedIn](https://linkedin.com/in/santanu-mondal-823401353) ·
[LeetCode](https://leetcode.com/u/santanu_7/)

</div>

---

## Contents

- [Introduction](#introduction)
- [Highlights](#highlights)
- [Portfolio sections](#portfolio-sections)
- [Selected projects](#selected-projects)
- [Project demo images](#project-demo-images)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Run locally](#run-locally)
- [Available commands](#available-commands)
- [Content and customization](#content-and-customization)
- [Motion, accessibility, and performance](#motion-accessibility-and-performance)
- [SEO and deployment](#seo-and-deployment)
- [Security](#security)
- [Contributing](#contributing)
- [Contact](#contact)

## Introduction

This is the source code for my personal portfolio, built to present my journey
as a Computer Science and Engineering undergraduate focused on Artificial
Intelligence and Machine Learning.

The experience combines conventional, keyboard-accessible HTML sections with a
single lazy-loaded 3D canvas. As visitors scroll, the camera and scene respond
to page progress; the opening accordion offers a compact way to explore each
section.

**Live portfolio:** [santanu-mondal-portfolio.netlify.app](https://santanu-mondal-portfolio.netlify.app/)

## Highlights

- **Scroll-driven 3D scene** — React Three Fiber, Three.js, a Catmull–Rom camera
  path, particles, local lighting, and post-processing.
- **Interactive section accordion** — six color-accented panels link to the
  portfolio sections, with touch-aware expand/collapse behavior.
- **Real project details** — descriptions and highlights, with links and
  screenshots where available.
- **Recruiter essentials** — resume download, profile photo, certifications,
  education, experience, and contact links.
- **Mobile-aware rendering** — capped renderer pixel ratio, reduced mobile
  particle count, and antialiasing disabled on mobile.
- **Motion-aware fallback** — reduced-motion users and browsers unable to use
  WebGL receive a static visual fallback.
- **Automated repository checks** — GitHub Actions runs ESLint and a production
  build for pushes and pull requests to `main`.

## Portfolio sections

| Section | What visitors can find |
| --- | --- |
| Hero | Introduction, career focus, resume download, and section accordion |
| About | Background, location, and profile photo |
| Skills | Languages, AI/ML topics, and tools |
| Certifications | Selected credentials and available credential IDs |
| Projects | Project descriptions, highlights, screenshots, and verified links |
| Experience | Internship, education, and coding-club experience |
| Contact | Email and public professional profiles |

## Selected projects

| Project | Summary | Links |
| --- | --- | --- |
| **AI Agent for Email Reply Automation** | Classifies incoming messages, summarizes context, and drafts replies for human review. | Demo images below |
| **Birthday Wish Maker** | Responsive web app for creating and sharing personalized birthday wishes. | [Live app](https://birthday-wishmaker.netlify.app/) · [Source](https://github.com/santanu737/birthday-wish-website) |
| **House Price Prediction Model** | Regression project with data cleaning, feature engineering, preprocessing, and model evaluation. | — |
| **Campus Electricity Consumption Forecasting** | Regression-based forecasting using time-series consumption data and feature analysis. | [Source](https://github.com/santanu737/smart-energy-analytics) |

Project metrics and repository links are included only when verified; no
unprovided model scores or dataset sizes are claimed.

## Project demo images

These are real screenshots from the email-reply workflow project, not mock
portfolio screenshots.

<table>
  <tr>
    <td align="center" width="50%">
      <a href="public/images/projects/email-reply-review.png">
        <img src="public/images/projects/email-reply-review.png" alt="Relay review screen with an AI-generated reply draft" width="100%" />
      </a>
      <strong>AI reply draft awaiting human review</strong>
    </td>
    <td align="center" width="50%">
      <a href="public/images/projects/email-reply-gmail.png">
        <img src="public/images/projects/email-reply-gmail.png" alt="Gmail thread showing the generated reply" width="100%" />
      </a>
      <strong>Generated reply shown in the email thread</strong>
    </td>
  </tr>
</table>

## Technology stack

| Area | Tools |
| --- | --- |
| UI | React 19, JavaScript, CSS |
| Build and dev server | Vite |
| 3D rendering | Three.js, React Three Fiber, Drei |
| Scene effects | `@react-three/postprocessing` |
| Animation and scroll | GSAP, ScrollTrigger, Lenis |
| State | Zustand |
| Code quality | ESLint, GitHub Actions |
| Hosting | Netlify |

## Architecture

```mermaid
flowchart TD
    Visitor[Visitor / Browser] --> App[React app]
    App --> UI[HTML sections and navigation]
    App --> LazyScene[Lazy-loaded PageScene]
    UI --> Content[src/data/portfolio.js]
    Scroll[Lenis + GSAP ticker] --> Progress[useScrollProgress]
    Progress --> Store[Zustand store]
    Store --> Scene[SceneController]
    LazyScene --> Canvas[React Three Fiber Canvas]
    Canvas --> Scene
    Scene --> Camera[CameraRig]
    Scene --> Effects[Particles, shader background, local lights]
```

### Rendering approach

- `src/App.jsx` composes the page and lazy-loads `PageScene`.
- Components in `src/components/ui/` render the semantic HTML interface.
- Components in `src/components/canvas/` own the React Three Fiber scene.
- `useScrollProgress` tracks the active page section and scroll progress.
- `SceneController` updates scene state; `CameraRig` follows configured camera
  and look-at waypoints.
- `src/data/portfolio.js` is the single source of truth for portfolio copy and
  project records.

## Repository structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/       # Bug report and feature request forms
│   ├── workflows/ci.yml      # Lint and production build checks
│   ├── dependabot.yml        # Monthly dependency update checks
│   └── pull_request_template.md
├── public/
│   ├── images/projects/      # Project screenshots
│   ├── profile.png
│   └── resume.pdf
└── src/
    ├── components/
    │   ├── canvas/           # Three.js and React Three Fiber components
    │   └── ui/               # Flat HTML interface and sections
    ├── data/portfolio.js     # Portfolio content
    ├── hooks/                # Device, motion, and scroll hooks
    └── store/                # Zustand state
```

## Run locally

### Requirements

- Node.js 22 or newer
- npm
- Git

### Install and start

```bash
git clone https://github.com/santanu737/my-3d-portfolio.git
cd my-3d-portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite in your terminal.

No environment variables or backend services are required to run the portfolio.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint on `src/` |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Before submitting a change, run:

```bash
npm run lint
npm run build
```

## Content and customization

- Update biography, section labels, projects, certifications, and experience in
  [`src/data/portfolio.js`](src/data/portfolio.js).
- Keep theme colors and font settings in CSS custom properties in
  [`src/index.css`](src/index.css).
- Put new Three.js, React Three Fiber, or Drei components under
  `src/components/canvas/`.
- Put flat HTML sections and UI in `src/components/ui/`.
- Place project images under `public/images/projects/` and use accurate alt
  text.
- Only add personal details, links, credentials, screenshots, and results that
  are verified.

## Motion, accessibility, and performance

- `useReducedMotion` observes the operating system's reduced-motion setting.
- The custom cursor is disabled for touch devices and reduced-motion users.
- Interactive controls use native links/buttons and visible `:focus-visible`
  styling.
- Mobile rendering disables antialiasing, caps DPR at `1`, and reduces the
  particle count.
- Desktop DPR is clamped to `[1, 2]`; adaptive DPR and performance monitoring
  can lower scene quality when needed.
- The main 3D scene is lazy-loaded and wrapped in `Suspense`.
- Scene lighting is local; the canvas does not depend on a third-party HDR
  environment download.

## SEO and deployment

The page currently defines a title, description, keywords, author, theme color,
Open Graph title/description, and a Twitter card in `index.html`.

The site is deployed on Netlify:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Live URL:** [santanu-mondal-portfolio.netlify.app](https://santanu-mondal-portfolio.netlify.app/)

## Security

This is a static frontend with no portfolio-owned API, authentication, or
database. Security reports should be sent privately; see
[`SECURITY.md`](SECURITY.md).

## Contributing

Bug fixes, accessibility improvements, performance work, and documentation
improvements are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for project
conventions and verification steps. Please do not submit guessed personal
details, fake metrics, or unverified links.

## Contact

- **Email:** [santanu7299@gmail.com](mailto:santanu7299@gmail.com)
- **GitHub:** [@santanu737](https://github.com/santanu737)
- **LinkedIn:** [Santanu Mondal](https://linkedin.com/in/santanu-mondal-823401353)
- **LeetCode:** [santanu_7](https://leetcode.com/u/santanu_7/)

---

<div align="center">

Built by **Santanu Mondal** · [Visit the portfolio](https://santanu-mondal-portfolio.netlify.app/)

</div>

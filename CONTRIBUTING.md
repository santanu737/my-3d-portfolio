# Contributing

Thanks for taking the time to help improve this portfolio. Focus contributions
on bug fixes, accessibility, performance, responsive behavior, and documentation.

## Set up locally

Requirements: Node.js 22 or later and npm.

```bash
git clone https://github.com/santanu737/my-3d-portfolio.git
cd my-3d-portfolio
npm ci
npm run dev
```

## Project conventions

- Use Vite, React, and JavaScript; do not add TypeScript or another bundler.
- Place Three.js, React Three Fiber, and Drei components in
  `src/components/canvas/`; keep flat HTML UI in `src/components/ui/`.
- Keep user-facing content in `src/data/portfolio.js`.
- Respect reduced-motion preferences and mobile performance constraints.
- Do not invent personal details, project results, links, or credentials.
- Avoid unrelated changes and never commit credentials or private data.

## Verify changes

Run both checks before opening a pull request:

```bash
npm run lint
npm run build
```

For visual changes, include before/after screenshots and note the browser/device
you checked. Pull requests should explain the change, its scope, and verification
performed.

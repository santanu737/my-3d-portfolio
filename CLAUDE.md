# CLAUDE.md — my-3d-portfolio

This repository is a personal portfolio built with Vite, React 19, JavaScript,
Three.js, React Three Fiber, Drei, GSAP, Lenis, Zustand, Leva, and
@react-three/postprocessing.

## Non-negotiable project rules

1. Use Vite + React 19 + JavaScript only. Do not add TypeScript, `.tsx`, or
   another bundler.
2. Put every Three.js, `@react-three/fiber`, or `@react-three/drei` component
   under `src/components/canvas/`.
3. Put flat HTML/CSS UI under `src/components/ui/`.
4. Keep all user-facing text in `src/data/portfolio.js`. This is the
   PERMANENT data file name. Do NOT rename or migrate it to `content.js` —
   an earlier roadmap note planned that migration; it was never carried out
   and is now cancelled. Ignore any reference to `content.js` elsewhere.
5. Keep colors and fonts in CSS variables in `src/index.css`.
6. Run `npm run lint && npm run build` after every implementation task and
   fix only errors caused by that task before stopping for review.
7. Clamp renderer DPR to the `[1, 2]` range. Never pass an unrestricted
   `window.devicePixelRatio`.
8. Provide a low-quality mobile fallback: fewer objects/particles,
   antialiasing disabled, DPR capped at 1, and a static fallback when WebGL
   is unavailable or reduced motion requires it.
9. Preserve reduced-motion support (`src/hooks/useReducedMotion.js`) and
   isMobile detection (`src/hooks/useIsMobile.js`) across all new or edited
   components.
10. Never commit automatically. After lint/build passes, stop and show the
    output — the user reviews visually before approving a commit. Once
    approved, commit as a small, reviewable commit and push to
    `origin/main`.
11. Do NOT use an external HDR/Environment preset (e.g. Drei's
    `<Environment preset="...">`). This was deliberately removed — it
    depends on an external CDN fetch (`potsdamer_platz_1k.hdr` via
    raw.githack.com) that can fail in production and block the entire
    Canvas from mounting. Scene lighting uses local lights only: ambient
    light, a directional key light, a cyan point light, a pink point light.
12. Never create geometries or materials inside `useFrame`, and never
    recreate them on every render with changing `args`.
13. Before any task that touches the hero visual, confirm which component
    is currently active: `src/components/ui/SectionAccordion.jsx` is the
    CURRENT hero visual. `NeuralNetwork.jsx` and `LayerStack.jsx` are
    earlier iterations kept in the codebase but NOT currently rendered —
    do not assume either of them is live without checking `Hero.jsx` first.
14. Every new/edited field referenced in a UI component must actually exist
    in `src/data/portfolio.js` with the exact same name. A component
    reading `personalInfo.someField` that isn't in the data file causes a
    silent blank render or a crash — always grep for a new field's usages
    across every component before considering a content task done.
15. When hiding content that depends on optional data (e.g. a social link
    with no URL), conditionally render it — never leave a dead/non-functional
    link or label in the DOM.

## Current architecture

- `src/App.jsx` — navigation, lazy persistent canvas, flat sections (About,
  Skills, Projects, Timeline/Experience, Contact, Footer).
- `src/components/canvas/PageScene.jsx` — the Canvas wrapper (Suspense +
  fallback). Split out of the original monolithic `PageScene.jsx`.
- `src/components/canvas/SceneController.jsx` — scroll-driven object/camera/
  fog updates; reads `scrollProgress`/`activeSection` from the Zustand
  store; owns local scene lighting (no external Environment).
- `src/components/canvas/CameraRig.jsx` — Catmull-Rom scroll-driven camera
  path with per-section waypoints.
- `src/components/canvas/Hero.jsx` — hero wrapper (scroll scale/parallax);
  currently renders `SectionAccordion` via the HTML layer, not a 3D mesh.
- `src/components/canvas/NeuralNetwork.jsx` — dense layered node/edge
  network visual (cream nodes, teal backdrop). Built, NOT currently
  rendered. Left in place for possible future reuse.
- `src/components/canvas/LayerStack.jsx` — isometric row of 5 colored,
  clickable panels with hover glow/scroll-to-section. Built, NOT currently
  rendered. Left in place for possible future reuse.
- `src/components/ui/SectionAccordion.jsx` — CURRENT ACTIVE hero visual: an
  HTML/CSS accordion of 5 vertical panels (About, Skills, Projects,
  Experience, Contact), one per `navItems` entry. Each has an assigned
  color, expands on hover/tap to show title + description + "Explore
  section" link, collapses others to thin numbered strips with a vertical
  section-name label always visible. Includes a first-visit hover hint
  (pulse + "Hover to explore" text) that stops after first interaction.
  This is an HTML component layered over the 3D background, not inside the
  Canvas.
- `src/components/canvas/ParticleField.jsx`, `SecondaryRing.jsx`,
  `BackgroundShader.jsx` — ambient 3D background elements.
- `src/components/canvas/WorldContent.jsx` — floating 3D section labels and
  accent-colored orbiting dots rendered behind each HTML section as
  ambient decoration. Deliberately low-opacity/subtle so it does not
  compete with HTML content or duplicate the HTML section eyebrow labels.
- `src/components/canvas/sceneConfig.js` — `SECTION_CONFIGS` (per-section
  camera/light/fog parameters).
- `src/components/ui/CustomCursor.jsx` — desktop-only custom cursor;
  disabled on touch devices and for reduced-motion users.
- `src/store/useStore.js` — Zustand store: `scrollProgress`, `activeSection`,
  `isLoaded`, `soundOn`, `quality`, pointer position.
- `src/components/ui/` — `Nav`, `Hero` (flat HTML wrapper), `About`,
  `Skills`, `Projects`, `Timeline`, `Contact`, `Footer`, `SectionAccordion`,
  `CustomCursor`.
- `src/hooks/useScrollReveal.js` — GSAP `fromTo` fade-in-up reveals;
  initializes `isVisible` correctly for reduced-motion users on first
  render (fixed from an earlier timing bug).
- `src/hooks/useScrollProgress.js` — Lenis-driven smooth scroll synced with
  GSAP ScrollTrigger; writes active section and scroll progress into the
  Zustand store.
- `src/hooks/useIsMobile.js`, `src/hooks/useReducedMotion.js` — standalone
  hooks (previously inline in the old monolithic PageScene.jsx).
- `src/data/portfolio.js` — single source of truth for site content.
  Current exports: `personalInfo` (fields: name, role, location, email,
  about, availability, github, linkedin — NOTE: does NOT currently include
  heroSubtitle, tagline, heroCTA, heroSecondary, or footerNote — these are
  referenced by components but missing from data, see Task List below),
  `navItems` (label, href, color — color values: About #22d3ee, Skills
  #a78bfa, Projects #ec4899, Experience #f59e0b, Contact #2dd4bf), `skills`,
  `projects` (id, title, description, tags, year, featured, link, github),
  `experience` (id, type: "work"|"education", title, company, period,
  description — NOTE: Timeline.jsx also reads `item.location` which is NOT
  currently defined on any experience entry), `contact` (heading,
  subheading, availability, email, socials: {github, linkedin, twitter —
  twitter is currently null while Contact.jsx still renders an "X/Twitter"
  link unconditionally}).
- `PROJECT-ROADMAP.md` — step-by-step build log and task list; update
  after each completed task.

## Known resolved issues (do not reintroduce)

- Removed `<Environment preset="city">` — was causing CDN fetch failures
  that blocked Canvas mount in production.
- Fixed floating section-label/dot opacity in `WorldContent.jsx` that was
  bleeding through across sections due to incorrect nested material
  targeting — opacity must target the actual Drei `<Text>` material
  directly, not a parent group's first child.
- Fixed hero icosahedron subdivision (was too smooth to read as faceted) —
  not currently rendered, but if reused, keep subdivision level 1 with
  `flatShading` enabled.

## Known currently-broken issues (see Task List for fix order)

- Hero CTA buttons and supporting text are blank: `Hero.jsx` reads
  `personalInfo.heroSubtitle`, `personalInfo.tagline`,
  `personalInfo.heroCTA`, `personalInfo.heroSecondary` — none exist in
  `portfolio.js`.
- Footer note is blank: `Footer.jsx` reads `personalInfo.footerNote` —
  does not exist in `portfolio.js`.
- Contact section renders a non-functional "X / Twitter" link item even
  though `contact.socials.twitter` is `null`.
- `Timeline.jsx` renders `item.location` for each experience entry, but no
  `experience` entry defines a `location` field — renders empty.
- `index.html` has two different `<meta name="description">` tags; the
  second is stale/inaccurate and should be removed, keeping one accurate
  AI/ML-focused description.
- `index.html` keywords/description still frame the site as "Full-Stack
  Developer & 3D Web Artist" rather than the actual AI/ML positioning.
- No `og:image`/`twitter:image` social preview image configured.
- Repeated browser console warning: `THREE.WebGLShadowMap:
  PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead` — low
  priority, cosmetic/future-proofing only.
- `src/assets/hero.png`, `react.svg`, `vite.svg` — unused template leftovers,
  safe to delete (confirm `hero.png` isn't wanted before deleting).

## Performance guardrails

- Do not create geometries or materials inside `useFrame`.
- Memoize reusable buffers, geometries, materials, and observer configuration.
- Keep particle/node counts modest; reduce on mobile or low-quality mode
  (target roughly 50-80 desktop / 20-30 mobile for dense instanced
  elements).
- Use `Suspense` around lazy or asynchronous scene resources.
- Pause or reduce rendering when the document is hidden where practical.
- Use `THREE.BufferGeometry`/instanced meshes for repeated elements — never
  one mesh per instance.
- The `drei` bundle chunk is large (~1.2 MB minified) — expected for a
  Three.js-heavy site; further splitting is a "Priority 4 / polish" item,
  not urgent.

## Workflow

Read the relevant files before editing, make surgical changes scoped to
exactly what was asked, run the required lint/build checks, and update
`PROJECT-ROADMAP.md` after each completed step. Do not commit
automatically — stop after lint/build passes and show the output; the
user reviews visually (and functionally, e.g. clicking links) before
approving a commit. One task at a time unless explicitly told otherwise.









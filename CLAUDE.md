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

















## Next Steps — prioritized task list

Work through these one at a time, in order, unless told otherwise. Each
task = one prompt, one lint/build check, one visual/functional review,
one commit, before moving to the next. Do not bundle multiple tasks into
one prompt.

### Priority 1 — Fix broken/missing content (do these first, in order)

- [x] **Task 1.1 — Fix blank hero text/buttons.** Add `heroSubtitle`,
  `tagline`, `heroCTA`, `heroSecondary` to `personalInfo` in
  `portfolio.js`. Content should reflect an AI/ML-focused positioning
  (e.g. tagline: "AI & ML Student / Builder", heroCTA: "View Projects",
  heroSecondary: "Get in Touch"). Confirm Hero.jsx renders them correctly.
- [x] **Task 1.2 — Fix blank footer note.** Add `footerNote` to
  `personalInfo` in `portfolio.js` (e.g. a short line + current year).
  Confirm Footer.jsx renders it.
- [x] **Task 1.3 — Hide the Twitter/X link when no URL exists.** Make
  Contact.jsx conditionally render the X/Twitter list item only when
  `contact.socials.twitter` is non-null. Do not add a fake URL.
- [x] **Task 1.4 — Fix empty experience location rendering.** Either add a
  `location` field to each `experience` entry in `portfolio.js` (e.g.
  "Remote", "Kolkata, India", "Adamas University") or make Timeline.jsx
  conditionally render the location element only when present. Prefer
  adding real location data since it's genuinely useful context.
- [x] **Task 1.5 — Fix duplicate/inaccurate SEO meta description.**
  `index.html` has two `<meta name="description">` tags. Remove the
  duplicate/stale one. Keep one accurate description focused on your
  actual AI/ML/CSE-student positioning, not "Full-Stack Developer & 3D
  Web Artist."
- [ ] **Task 1.6 — Update SEO keywords to match actual positioning.**
  Update `<meta name="keywords">` in index.html to reflect AI/ML/student
  focus (e.g. "AI, Machine Learning, Deep Learning, Python, Data Science,
  Student Portfolio") rather than "Full-Stack Developer, 3D, WebGL."

### Priority 2 — Improve recruiter usefulness

- [x] **Task 2.1 — Add a downloadable resume.** Add your resume as a PDF
  in `public/resume.pdf` (or similar), add a "Download Resume" button/link
  in the hero and/or Contact section, pointing to that file. Confirm it
  actually downloads/opens correctly in both dev and a production build.
- [ ] **Task 2.2 — Add GitHub links for all projects.** Currently only
  Birthday Wish Maker has both link + github. Add real GitHub repo URLs
  for: AI Agent for Email Reply Automation, House Price Prediction Model,
  University Campus Electricity Consumption Forecasting (in `projects` in
  portfolio.js — fields already support `github`, just need real URLs).
  If a repo genuinely doesn't exist/isn't public, say so rather than
  faking a link.
- [ ] **Task 2.3 — Add project screenshots or result visuals.** Replace
  the current CSS-generated abstract card visuals with real screenshots
  (app UI, a chart/graph of model results, etc.) for at least the
  featured projects. Store images in `public/images/projects/`. This
  needs real image files from you before the prompt can be written —
  gather these first.
- [ ] **Task 2.4 — Add measurable project results/metrics.** Expand each
  project's `description` (or add a new `results` field) with concrete
  metrics where you have them: model accuracy/F1/MAE, dataset size, time
  saved, deployment status, etc. This needs real numbers from you — gather
  these first, then we write the exact copy together.
- [ ] **Task 2.5 — Add a clear "what I built / my role" line per
  project.** One sentence per project stating your specific contribution,
  especially if any project was done with others.

### Priority 3 — Strengthen professional profile

- [x] **Task 3.1 — Add certifications section/list.** You have 20+ real
  certifications per your CV (Oracle, AWS, IBM, Microsoft, NASSCOM,
  Cisco). Add a new `certifications` array to portfolio.js and a new
  section or sub-section component to display them (at least the
  "Featured" ones from your CV, with credential IDs where you want them
  shown publicly).
- [x] **Task 3.2 — Add coding-profile links if applicable.** Added the
  user-provided LeetCode profile to the Contact section. HackerRank and Kaggle
  were not added because no public URLs were provided.
- [ ] **Task 3.3 — Add a clearer career-goal statement.** One line, likely
  already covered by Task 1.1's `tagline`/`heroSubtitle` — revisit once
  that's live to confirm it reads as a clear goal statement, not just a
  description.
- [ ] **Task 3.4 — Profile photo (optional, your call).** Only if you want
  one — add a professional photo to the About section. Skip if you'd
  rather keep it text/abstract-only.

### Priority 4 — Publishing polish

- [ ] **Task 4.1 — Add social preview image (og:image).** Create/choose a
  1200×630 preview image, add it to `public/`, wire up `og:image` and
  `twitter:image` meta tags in index.html.
- [ ] **Task 4.2 — Add canonical URL.** Once you know your deployed domain
  (e.g. Vercel/Netlify URL or custom domain), add a `<link rel="canonical">`
  tag.
- [ ] **Task 4.3 — Add robots.txt and sitemap.xml.** Simple static files
  in `public/`, low effort, helps discoverability.
- [ ] **Task 4.4 — Clean up PCFSoftShadowMap deprecation warning.** Update
  shadow map type in SceneController.jsx from the deprecated
  `PCFSoftShadowMap` to `PCFShadowMap` (or the current recommended type),
  confirm shadows still look acceptable after the change.
- [ ] **Task 4.5 — Remove unused template assets.** Delete
  `src/assets/react.svg`, `src/assets/vite.svg`. Confirm with user before
  deleting `src/assets/hero.png` (check if it's wanted first).
- [ ] **Task 4.6 — Bundle size optimization (optional/later).** Investigate
  importing only needed Drei features / further code-splitting if the
  ~1.2MB drei chunk becomes a real problem — not urgent, revisit only if
  load time is a genuine complaint later.

### Deferred / optional (do not start without explicit request)

- Contact form (needs a real backend/service like Formspree — a fake form
  is worse than the current email link; only build if you choose a
  service).
- Dark/light theme switch, sound toggle, project filtering/search,
  language switcher, blog/CMS, testimonials — all explicitly optional per
  audit, skip unless specifically requested later.
- The previously-noted "optional sound" roadmap item is cancelled — sound
  can hurt usability if unexpected; do not implement unless requested.

## Accessibility follow-ups (fold into relevant tasks above where natural)

- Add a "Skip to content" link.
- Confirm keyboard navigation works through the SectionAccordion (tab
  order, Enter/Space to expand or activate).
- Fix any duplicate nested `<section>` landmarks (check App.jsx vs.
  component-internal `<section>` tags for double-wrapping).
- Use valid machine-readable `dateTime` values anywhere dates are
  displayed (e.g. `<time dateTime="2026-09">`) if not already present.
















  ## When real information is missing

Several tasks in PROJECT-ROADMAP.md require real content that doesn't
exist yet: a resume PDF, real GitHub repo URLs, project screenshots,
measurable project metrics (accuracy, MAE, dataset size, etc.),
certification details, hero/footer copy, and similar.

Rule: NEVER invent, guess, or placeholder this kind of content. If a task
needs something like this and it is not already provided in this
conversation or in the project files, STOP and ask the user for it
specifically — name exactly what's missing (e.g. "I need the GitHub URL
for the House Price Prediction project" or "I need a resume PDF file
placed in public/resume.pdf before I can wire up the download button").

Do not write fake metrics, fake links, fake credential IDs, or filler
text and present it as real. A missing real fact is always better
represented as "not yet provided" (or simply not done) than as invented
content, since this is a professional portfolio that may be seen by
recruiters — any fabricated claim is a real risk, not just a cosmetic
placeholder.

This applies to: resume files, certificate credential IDs, GitHub repo
URLs, live demo URLs, project screenshots/images, measurable results
(accuracy/F1/MAE/dataset size/etc.), professional photos, social media
handles, email addresses, phone numbers, location details, and any other
factual claim about the user or their work.

Wording, layout, copy structure, color choices, and animation timing are
NOT "real information" in this sense — those are fine to propose and
suggest to the user as before.
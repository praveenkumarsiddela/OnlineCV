# Praveen Kumar Siddela · Portfolio

A cinematic, interactive portfolio for a Senior Data Engineer, live at
**https://praveenkumarsiddela.github.io/OnlineCV/**.

Built with React 19, TypeScript, Vite, Tailwind CSS 4, Motion and a lazy-loaded
Three.js scene. It deploys to GitHub Pages with GitHub Actions.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173/OnlineCV/
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/` | **All text and data.** Profile, career chapters, skills, architecture diagrams, projects and credentials. Edit these files to update the site. |
| `src/sections/` | One component per page section (Hero, About, Journey, TechUniverse, Architecture, Projects, Credentials, Contact, Nav). |
| `src/components/ui/` | Reusable UI: magnetic buttons, tilt cards, section headings. |
| `src/components/motion/` | Animation pieces: reveals, split text, cursor, loader, scroll progress. |
| `src/components/ambient/` | Background atmosphere and the Three.js hero scene. |
| `src/components/worlds/` | The custom SVG environment drawn for each company chapter. |
| `src/styles/index.css` | Design tokens (colours, fonts, easing) and shared utilities. |
| `src/assets/img/` | Optimised WebP images. |
| `public/files/Praveen_Resume.pdf` | The résumé the site links to. Replace this file to update it. |

## Content notes

- Skill levels follow the knowledge base exactly: hands-on, worked with, know the concepts, studied. There are no percentage ratings.
- Figures marked **staging** or **DEV** come from those environments; the production result is not confirmed.
- The Oracle extraction framework is credited to a teammate; Praveen's part was the source analysis, early design and runbook.

## Accessibility and performance

- Respects `prefers-reduced-motion`: the 3D scene, cursor, intro and looping animations switch off.
- Keyboard: skip link, visible focus, arrow keys in tab lists, Escape closes dialogs and the mobile menu.
- Three.js loads only after first paint, renders only while the hero is visible, and caps the pixel ratio.
- Images are WebP and lazy-loaded below the fold.

## Deployment

`.github/workflows/static.yml` builds on every pull request and builds and
deploys on every push to `main`. The Vite `base` is `/OnlineCV/` to match the
GitHub Pages path. Set `PREVIEW_BASE=./` to build a copy that works from any folder.

# Miquel Manzano — Portfolio

> Bilingual developer portfolio with a broadcast-terminal aesthetic, built as a fully static Next.js site.

[![CI](https://github.com/Goti112/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Goti112/portfolio/actions/workflows/ci.yml)
[![Live site](https://img.shields.io/badge/live-miquelmanzano.com-a65357)](https://www.miquelmanzano.com)

**Live:** [www.miquelmanzano.com](https://www.miquelmanzano.com)

![Portfolio hero section](docs/screenshots/portfolio-hero.webp)

## About

This is my personal portfolio as an application developer. It is designed for
recruiters first: projects with live demos come right after the introduction,
then experience, technologies, education and contact. The "broadcast" look stays
in the hero; the rest of the page is kept plain so the work is easy to read.

## Highlights

- **Bilingual content (ES / EN)** from a single typed content model, with
  validation that keeps both languages structurally in sync.
- **Technologies backed by projects**: content validation fails if the list
  names one that no published project uses.
- **Project cards built for scanning**: summary, demo and code links, what I
  built, stack and a click-to-enlarge screenshot.
- **Readable from the first frame**: no intro animation covers the content, and
  a test keeps readable text at 13px or more.
- **Accessible and motion-aware**: keyboard navigation, skip link, automated
  axe checks, and every animation respects `prefers-reduced-motion`.
- **Fully static export** served by Vercel, with no client-side data fetching.

![Projects section](docs/screenshots/portfolio-projects.webp)

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (static export), React 19 |
| Language | TypeScript |
| Styling | Modern CSS with design tokens, no UI framework |
| Motion | GSAP + ScrollTrigger |
| Quality | ESLint, strict TypeScript, content validation scripts |
| Testing | Playwright end-to-end tests, axe-core accessibility checks |
| Delivery | GitHub Actions CI, Vercel |

## Getting started

Requirements: Node.js 24 and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Spanish is served at `/`
and `/es`, English at `/en`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` |
| `npm start` | Serve the built site locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate route types and run the TypeScript compiler |
| `npm run validate:content` | Validate the ES and EN content files |
| `npm run test:e2e` | Build and run the Playwright test suite |

## Project structure

```text
src/
  app/          Routes and layouts for each locale
  components/   Page sections (header, projects, experience, technologies, education, contact)
  content/      Typed ES / EN content and external destinations
  lib/          Content validation and shared helpers
  motion/       GSAP scenes and motion contracts
  styles/       Design tokens and section styles
tests/          Playwright end-to-end and accessibility tests
scripts/        Content validation and local static server
```

## Related projects

- [Weft](https://github.com/Goti112/weft): local-first collaborative text editor with a Java and Spring Boot sync server.
- [Animelist](https://github.com/Goti112/animelist): anime tracker with list import and taste comparison.
- [GitHub City](https://github.com/Goti112/github-city): turns any GitHub profile into a 3D city.
- [lookdiff](https://github.com/Goti112/lookdiff): compares how a web app looks before and after a change.

## Contact

- Website: [miquelmanzano.com](https://www.miquelmanzano.com)
- Email: [mmanz2606@gmail.com](mailto:mmanz2606@gmail.com)
- GitHub: [@Goti112](https://github.com/Goti112)

---

© Miquel Manzano. All rights reserved. The source code is public for reference;
please do not reuse the design or content without permission.

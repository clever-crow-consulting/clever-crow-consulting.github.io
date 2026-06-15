# Clever Crow Consulting LLC — Website

Marketing site for Clever Crow Consulting LLC, a data science, data
engineering, and web development consultancy based in Tampa, Florida and
Nokia, Finland.

This is a 2026 rebuild that replaces the original 2020 Bootstrap template with a
modern, accessible, dependency-light stack.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for dev server and build
- **Tailwind CSS v3** with class-based dark mode
- **react-router-dom** for client-side routing
- No Bootstrap, jQuery, Font Awesome, or external UI libraries
- No third-party form services or analytics

## Getting started

Requires Node 18+ (developed against Node 22).

```bash
npm install     # install dependencies
npm run dev     # start the dev server at http://localhost:5173
```

## Scripts

| Command             | Description                                      |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start the Vite dev server with hot reload        |
| `npm run build`     | Type-check and produce a production build in `dist/` |
| `npm run preview`   | Serve the production build locally               |
| `npm run typecheck` | Run the TypeScript compiler without emitting     |

## Project structure

```
public/
  img/                  Brand and portfolio images (logo, client logos)
  favicon.ico / .png    Site icon
  robots.txt
  sitemap.xml           Basic structure; add production URLs at deploy time
src/
  components/
    Navigation.tsx      Responsive nav with mobile hamburger + theme toggle
    Footer.tsx          Site footer (locations, links, copyright)
    Button.tsx          Reusable button (renders <button> or router <Link>)
    Card.tsx            Reusable content card
    ThemeToggle.tsx     Dark/light toggle button
  context/
    ThemeContext.tsx    Dark mode state, persisted to localStorage
  pages/
    Home.tsx            Hero, intro, CTA, skills callout
    Services.tsx        Service offerings
    Portfolio.tsx       Example projects
    About.tsx           Company story
    NotFound.tsx        404 fallback
  App.tsx               Layout + routes
  main.tsx              App entry (Router + ThemeProvider)
  index.css             Tailwind layers + base styles
```

## Dark mode

Dark mode uses Tailwind's `class` strategy. An inline script in `index.html`
applies the saved theme (or the OS preference) before first paint to avoid a
flash of the wrong color scheme. The user's choice is persisted to
`localStorage` under the `theme` key.

## Accessibility

The site targets WCAG 2.1 AA:

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`,
  `<article>`) and a logical heading hierarchy.
- A "Skip to main content" link for keyboard users.
- Visible focus rings on all interactive elements via `:focus-visible`.
- Labels associated with every form input.
- Decorative images use empty `alt`; meaningful images have descriptive text.
- `prefers-reduced-motion` is respected.

## Deployment notes

This is a single-page app using client-side routing. When deploying to static
hosting, configure a catch-all rewrite so all routes serve `index.html`
(for example, Netlify `_redirects: /* /index.html 200`, or the equivalent on
your platform). Update `public/sitemap.xml` and `public/robots.txt` with the
production domain.

The original template lives in `_legacy_archive/` (git-ignored) for reference
and can be deleted once the rebuild is confirmed.

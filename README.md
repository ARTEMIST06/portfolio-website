# Portfolio Website

Personal portfolio website for **Arya Singh**, BCA student at Galgotias
University. Plain HTML, CSS and JavaScript — no framework, no build step —
showcasing projects in web development, APIs/backend and AI/ML, each linking
to its GitHub repository.

## Features

- **Hero, About, Skills, Projects and Contact sections** on a single page.
- **Project gallery with category filtering** — filter 12 linked projects by
  Web apps / APIs & backend / AI-ML / Tools, with a live "showing X of Y"
  count. Includes [Findora](https://github.com/ARTEMIST06/findora) and
  [DeepGuard](https://github.com/ARTEMIST06/deepguard) alongside 10 advanced
  systems/ML projects (Mini Git, a from-scratch neural network, a language
  interpreter, a BM25 search engine, and more).
- **Dark mode toggle** — respects the OS `prefers-color-scheme` on first
  visit and remembers the visitor's choice in `localStorage`.
- **Responsive layout** — CSS grid cards, collapsible mobile navigation.
- **Scroll-reveal animations** via `IntersectionObserver`, disabled for
  visitors who prefer reduced motion.
- **Accessible basics** — semantic landmarks, ARIA labels on toggles and
  filters, keyboard-focusable controls.

## Tech stack

- HTML5 (semantic markup)
- CSS3 (custom properties for theming, grid/flexbox, media queries)
- Vanilla JavaScript (ES6+, no dependencies)

## Setup / run

No installation or build step. Open `index.html` in a browser, or serve the
folder locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

To publish, drop the folder on any static host (GitHub Pages, Netlify,
Vercel): the site is just `index.html` + `css/` + `js/`.

### Customising

- Edit the name, about text and skills directly in `index.html`.
- Add a project by copying a `<article class="project-card">` block and
  setting its `data-category` to `web`, `api`, `ai` or `tool` — filtering
  picks it up automatically.
- Colours live in the CSS variables at the top of `css/style.css`
  (`:root` for light, `[data-theme="dark"]` for dark).

## Project structure

```
portfolio-website/
├── index.html     # All sections and project cards
├── css/
│   └── style.css  # Theming, layout, responsive + dark-mode styles
└── js/
    └── main.js    # Mobile nav, theme toggle, filtering, scroll reveal
```

## Honest scope

- A static one-page site: no backend, contact form, CMS or analytics. The
  contact section links to GitHub rather than collecting messages.
- Project descriptions are one-liners; full details live in each linked
  repository's README.

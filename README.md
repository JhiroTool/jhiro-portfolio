# Jhiro Ramir M. Tool — Portfolio

A dependency-free, single-page developer portfolio with a standalone print-ready resume page. Built with vanilla HTML, CSS, and JavaScript ES modules — no frameworks, no build step, no npm install.

## Features

### Content sections
| Section | What it shows |
|---|---|
| **Hero** | Animated headline, availability badge with pulsing indicator, CTAs, highlight proof-points |
| **About** | Portrait photo with mint mat frame + warm tint, floating "4th Year" badge, stat items |
| **Skills** | 14 skill chips + 3 numbered expertise cards with tech tags |
| **Selected Work** | 5 project cards (iMSafe, Eklaro, CampusConnect MAUI, Student Portal, Rock Your Body) in an asymmetric featured grid; linked cards are fully clickable |
| **Resume** | Preview card with photo, conversation starters, links to the standalone resume page |
| **How I Work** | Three principle cards with oversized ghost quote marks |
| **Contact** | Privacy-first form that drafts an email locally (no server, nothing stored) |

### Interaction layer (`asset/js/interactions.js`)
- Scroll progress bar and smart navbar (hides on scroll down, returns on scroll up)
- Active nav-link highlighting driven by scroll position
- IntersectionObserver scroll-reveal animations with stagger delays
- Custom two-part cursor with hover states (desktop, motion-safe only)
- 3D tilt on expertise and project cards; magnetic hover on nav links and buttons
- Whole-card click-through on linked project cards
- All effects respect `prefers-reduced-motion` and are disabled on touch/small screens

### Design system (`asset/css/styles.css`)
- Editorial paper theme: warm off-white, deep teal, burnt orange; Playfair Display + Inter + JetBrains Mono
- Depth layer: film-grain SVG noise, ambient radial gradients, giant "JRT" hero watermark, baseline grid
- Layered shadow scale (`--shadow-sm/md/lg/lift`), gradient text, button shine sweep
- Responsive breakpoints at 800px and 620px; accessible focus rings, skip link, ARIA labels

## Project structure

```
├── index.html              # Portfolio shell (SEO, social meta, JSON-LD, fonts)
├── resume.html             # Standalone print-ready resume (Print / Save as PDF)
├── asset/
│   ├── css/styles.css      # Full design system + component styles
│   ├── js/
│   │   ├── data.js         # All content: name, projects, skills, resume data
│   │   ├── components.js   # Render functions producing section markup
│   │   ├── interactions.js # Scroll, cursor, tilt, form behavior
│   │   └── main.js         # Entry point: mount + init
│   └── img/
│       ├── jhiro-portrait.png   # Portrait used in About, resume card, resume page
│       └── favicon.svg          # JRT monogram favicon
└── .freebuff/
    ├── preview-server.cjs  # Tiny static server used for local preview
    └── run.md              # How to run the preview
```

## Running locally

Any static server works because the site uses ES modules (which don't load from `file://`):

```bash
# Option 1: the bundled helper
node .freebuff/preview-server.cjs 4173

# Option 2: Python
python -m http.server 4173

# Option 3: VS Code Live Server — just open the folder
```

Then visit `http://127.0.0.1:4173`.

## Editing content

All text content lives in **`asset/js/data.js`** — name, email, GitHub, projects, skills, expertise, resume fields. Edit that one file; markup renders from it automatically.

- Swap the portrait by replacing `asset/img/jhiro-portrait.png` (used in all three photo spots).
- Colors and shadows are CSS custom properties at the top of `styles.css`.
- The resume page (`resume.html`) is intentionally separate and hand-written so it prints cleanly.

## Deploying

The site is fully static — upload the folder as-is:

- **GitHub Pages**: push to a repo, enable Pages on the main branch root.
- **Netlify / Vercel / Cloudflare Pages**: drag-and-drop the folder; no build command, output directory is the root.

## Browser support

Modern evergreen browsers. Graceful degradation: reveal animations become visible-by-default without IntersectionObserver, fonts fall back to system serif/sans/mono, and all interactive extras are progressive enhancements.

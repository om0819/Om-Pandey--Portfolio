<div align="center">

# Om Pandey

### AI Developer · Data Analytics Enthusiast · Computer Science Student

Building thoughtful digital products at the intersection of AI, data, and web technologies.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES202x-F7DF1E?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GSAP](https://img.shields.io/badge/Animation-GSAP-88CE02?logo=greensock&logoColor=111)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Scroll-Lenis-111111)](https://lenis.darkroom.engineering/)

[Portfolio Repository](https://github.com/om0819/Om-Pandey--Portfolio) · [GitHub](https://github.com/om0819) · [LinkedIn](https://www.linkedin.com/in/om-pandey-71242633a/)

</div>

---

## About this portfolio

This is my personal developer portfolio: a place to share selected projects, technical skills, achievements, and the journey behind the work.

The site pairs a peach-inspired visual identity with responsive layouts, smooth scrolling, and motion-led interactions.

> **Portfolio preview:** A live-site screenshot will be added here after the production URL is confirmed. The repository currently contains the original portrait and visual assets, but no verified browser screenshot.

## Featured work

| Project | Focus |
|---|---|
| **NeuralRetail** | AI-enabled retail intelligence |
| **SmartRail India** | Railway journey and route planning concept |
| **SkillBridge AI** | AI-powered competency and job-readiness platform |

Explore the portfolio's project section and source data for the latest descriptions and links.

## Highlights

- Interactive hero with a personalized avatar experience
- Cursor-responsive avatar interactions
- Smooth scrolling with Lenis
- GSAP-powered transitions and scroll animations
- About, work, journey, skills, milestones, and contact sections
- Responsive experience for desktop and mobile
- Search and social metadata with Person structured data

## Built with

| Area | Tools |
|---|---|
| UI | React 19 |
| Build | Vite |
| Language | JavaScript (ES modules) |
| Animation | GSAP |
| Smooth scrolling | Lenis |
| Styling | CSS3 |
| Fonts | Bricolage Grotesque, DM Sans, Caveat |
| Deployment target | Vercel |

## Project structure

```text
.
├── docs/                  # SEO, performance, and audit notes
├── public/
│   ├── img/               # Portraits, avatar frames, and visual assets
│   ├── favicon.svg
│   ├── resume.pdf
│   └── robots.txt
├── src/
│   ├── components/        # Portfolio sections and UI components
│   ├── lib/               # Shared utilities and motion helpers
│   ├── styles/            # Global styles and responsive rules
│   ├── App.jsx
│   ├── data.js             # Portfolio content and project data
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Run locally

### Requirements

- Node.js (current LTS recommended)
- npm

### Setup

```bash
git clone https://github.com/om0819/Om-Pandey--Portfolio.git
cd Om-Pandey--Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Where to make changes

| Content | File or directory |
|---|---|
| Profile, projects, skills, milestones | `src/data.js` |
| Page sections and interactions | `src/components/` |
| Shared animation utilities | `src/lib/` |
| Global styles and responsive layout | `src/styles/global.css` |
| Images and avatar frames | `public/img/` |
| SEO and social metadata | `index.html` |

Keep filenames and asset references in sync when replacing images.

## Deploy with Vercel

This is a Vite application and should be deployed from the repository root.

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Root directory | `./` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` (or platform default) |

No production domain is hard-coded in this repository. Once the final domain is selected, update the canonical URL, Open Graph URL, and absolute social-image URL as described in [SEO setup](docs/SEO-SETUP.md).

## Documentation

- [SEO setup](docs/SEO-SETUP.md)
- [Performance notes](docs/PERFORMANCE-NOTES.md)
- [Final quality audit](docs/PHASE5-AUDIT.md)

## Connect

- **GitHub:** [@om0819](https://github.com/om0819)
- **LinkedIn:** [Om Pandey](https://www.linkedin.com/in/om-pandey-71242633a/)
- **Email:** [ompandeyabesit08@gmail.com](mailto:ompandeyabesit08@gmail.com)

---

<div align="center">

Made with curiosity, creativity, and a focus on thoughtful web experiences.

</div>

# Om Pandey — Developer Portfolio

A personal portfolio built with React and Vite to present my work, technical skills, projects, achievements, and learning journey as a Computer Science student.

The experience combines a peach-inspired visual identity with interactive motion, smooth scrolling, and a responsive layout.

## Overview

- Interactive hero section with a personalized avatar experience
- Cursor-responsive avatar and visual interactions
- Smooth scrolling powered by Lenis
- GSAP-powered transitions and scroll animations
- About, projects, journey, skills, milestones, and contact sections
- Responsive layouts for desktop and mobile
- SEO metadata, social sharing metadata, and structured data

## Featured Projects

The portfolio currently showcases:

- **NeuralRetail**
- **SmartRail India**
- **SkillBridge AI**

Project descriptions, links, and supporting details are maintained in the portfolio data.

## Tech Stack

| Area | Technology |
|---|---|
| UI | React 19 |
| Language | JavaScript (ES modules) |
| Build tool | Vite |
| Animation | GSAP |
| Smooth scrolling | Lenis |
| Styling | CSS3 |
| Typography | Bricolage Grotesque, DM Sans, Caveat |
| Deployment | Vercel-ready |

## Repository Structure

```text
.
├── docs/
│   ├── PERFORMANCE-NOTES.md
│   ├── PHASE5-AUDIT.md
│   └── SEO-SETUP.md
├── public/
│   ├── img/
│   │   ├── faces/
│   │   ├── hero-frames/
│   │   ├── photos/
│   │   └── stickers/
│   ├── favicon.svg
│   ├── resume.pdf
│   └── robots.txt
├── src/
│   ├── components/
│   ├── lib/
│   ├── styles/
│   ├── App.jsx
│   ├── data.js
│   └── main.jsx
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (use a current LTS release)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/om0819/Om-Pandey--Portfolio.git
cd Om-Pandey--Portfolio
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173`).

### 4. Create a production build

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

## Customization

| What to change | Where |
|---|---|
| Personal details, projects, skills, milestones | `src/data.js` |
| Page sections and interactions | `src/components/` |
| Shared animation utilities | `src/lib/` |
| Global styling and responsive rules | `src/styles/global.css` |
| Images and visual assets | `public/img/` |
| Page metadata | `index.html` |

Keep asset filenames and paths in sync with their references in the source code.

## Deployment

This repository is structured to deploy from its root directory on Vercel.

1. Import this GitHub repository into Vercel.
2. Set the **Root Directory** to `./`.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Deploy.

No production domain is assumed in this repository. Configure canonical and social URLs in `index.html` after selecting the final domain. See [SEO setup notes](docs/SEO-SETUP.md).

## Documentation

- [SEO setup](docs/SEO-SETUP.md)
- [Performance notes](docs/PERFORMANCE-NOTES.md)
- [Final quality audit](docs/PHASE5-AUDIT.md)

## Connect

- GitHub: [@om0819](https://github.com/om0819)
- LinkedIn: [Om Pandey](https://www.linkedin.com/in/om-pandey-71242633a/)
- Email: [ompandeyabesit08@gmail.com](mailto:ompandeyabesit08@gmail.com)

---

Built with curiosity, creativity, and a focus on thoughtful web experiences.

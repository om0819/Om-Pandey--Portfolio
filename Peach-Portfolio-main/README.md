# 🍑 Om Pandey — Interactive Developer Portfolio

An interactive, animation-rich personal portfolio built to showcase my work, technical skills, projects, achievements, and journey as a Computer Science student, AI Developer, Data Scientist, and Freelancer.

Designed with a playful peach-inspired aesthetic, smooth scrolling, interactive elements, and a personalized avatar experience.

## ✨ Features

- **Interactive Hero Section** – Personalized introduction with an animated avatar and dynamic text.
- **Cursor-Tracking Avatar** – Avatar responds to cursor movement for a more engaging experience.
- **Smooth Scrolling** – Enhanced scrolling experience using Lenis.
- **GSAP Animations** – Scroll-triggered animations, transitions, and interactive visual effects.
- **About Me** – Introduction, profile photographs, professional roles, and statistics.
- **Projects Showcase** – Dedicated project cards featuring descriptions, technologies, and repository links.
- **Journey Timeline** – An animated visual timeline highlighting academic and professional milestones.
- **Technical Skills** – Overview of programming languages, frameworks, and tools.
- **Achievements & Certifications** – Highlights of coding milestones and certifications.
- **Contact Section** – Direct email, GitHub, and LinkedIn connections.
- **Responsive Design** – Layout designed for desktop and mobile experiences.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, JavaScript |
| Build Tool | Vite |
| Animations | GSAP, ScrollTrigger, SplitText |
| Smooth Scrolling | Lenis |
| Styling | CSS3 |
| Typography | Bricolage Grotesque, DM Sans, Caveat |
| Version Control | Git & GitHub |

## 📂 Project Structure

```text
Peach-Portfolio-Om-Avatar-FIXED/
│
└── Peach-Portfolio-main/
    ├── public/
    │   ├── img/
    │   │   ├── faces/
    │   │   ├── photos/
    │   │   ├── stickers/
    │   │   └── hero-frames/
    │   ├── favicon.svg
    │   └── resume.pdf
    │
    ├── src/
    │   ├── components/
    │   │   ├── About.jsx
    │   │   ├── Art.jsx
    │   │   ├── Bits.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Hero.jsx
    │   │   ├── Journey.jsx
    │   │   ├── Skills.jsx
    │   │   ├── Work.jsx
    │   │   └── ...
    │   │
    │   ├── lib/
    │   │   ├── brands.js
    │   │   └── motion.js
    │   │
    │   ├── styles/
    │   │   └── global.css
    │   │
    │   ├── App.jsx
    │   ├── data.js
    │   └── main.jsx
    │
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/om0819/Portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

The portfolio is designed to make personal customization straightforward.

### Update Personal Information

Edit:

```text
src/data.js
```

Update your:
- Name and professional role
- Introduction and location
- Email address
- GitHub and LinkedIn profiles
- Resume path
- Projects and technology stacks
- Education and achievements
- Skills and certifications

### Update Images and Avatar

Replace or add assets inside:

```text
public/img/
```

Important directories:

- `faces/` – Profile and avatar images.
- `photos/` – About section and journey photographs.
- `stickers/` – Decorative visual elements.
- `hero-frames/` – Avatar animation frames.

Keep the filenames and paths consistent with the references in the source code.

### Customize Colors and Typography

Edit:

```text
src/styles/global.css
```

This file contains the main visual styling, typography, layout, and responsive styles.

## 🌐 Deployment

The project can be deployed using platforms that support Vite applications, such as:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)
- [GitHub Pages](https://pages.github.com/)

For Vercel:

1. Import your GitHub repository.
2. Keep the project root directory as the repository root.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Deploy.

## 👨‍💻 About Me

**Om Pandey**

Computer Science & Engineering Student | AI Developer | Data Scientist | Freelancer

I enjoy building technology-driven products, exploring machine learning, developing interactive web applications, and transforming ideas into practical solutions.

**Connect with me:**

- GitHub: [@om0819](https://github.com/om0819)
- LinkedIn: [Om Pandey](https://www.linkedin.com/in/om-pandey-71242633a/)
- Email: ompandeyabesit08@gmail.com

---

⭐ If you find this project interesting, feel free to explore the repository and connect with me.

**Built with curiosity, creativity, and a little bit of peach. 🍑**

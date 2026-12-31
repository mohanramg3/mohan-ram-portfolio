# Mohan Ram G. — Personal Developer Portfolio

A complete, modern, premium personal portfolio website for Mohan Ram G., a software developer. Built to present professional identity, showcase technical projects as individual case-study pages, and help recruiters and hiring managers understand the developer's capabilities.

---

## Introduction

This is a fully responsive, dark-first (with light theme) portfolio featuring:

- Animated hero with availability status and social links
- Editorial about section
- Interactive, category-tabbed skills showcase
- Filterable project gallery with dedicated detail pages per project (React Router)
- Experience timeline, education cards, 4-step development process
- Achievements/certification cards with image preview
- Contact form with full client-side validation and clear delivery states
- Custom loading animation, scroll-reveal transitions, back-to-top
- SEO & social preview metadata (Open Graph, Twitter, canonical, sitemap, robots.txt)

## Main Features

1. Dark / light theme toggle (default dark, saved to localStorage, respects system preference, no theme flash on load)
2. Animated hero section
3. Scroll reveal animations (respects `prefers-reduced-motion`)
4. Project category filters
5. Interactive skill groups (category tabs, keyboard accessible)
6. Resume download (local PDF path)
7. Contact form validation with loading / success / error feedback
8. Sticky navigation with active-section highlighting, smooth scroll, mobile menu
9. Fully responsive design (mobile → desktop)
10. Custom loading screen
11. SEO & social preview metadata with editable placeholder site URL

## Technology Stack

- React 18
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Motion for React (`motion` package) — hero animations
- React Router — project detail pages
- Lucide React — icons

## Folder Structure

```
mohan-ram-portfolio/
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── certificates/
│   ├── icons/
│   ├── resume.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _redirects
├── src/
│   ├── components/     Navbar, Footer, ThemeToggle, LoadingScreen,
│   │                   ScrollReveal, SectionHeading, ProjectCard,
│   │                   SkillCard, Button
│   ├── sections/       Hero, About, Skills, Projects, Experience,
│   │                   Education, DevelopmentProcess, Achievements, Contact
│   ├── pages/          Home, ProjectDetails, NotFound
│   ├── data/           profile, projects, skills, experience,
│   │                   education, certifications, navigation
│   ├── hooks/          useTheme, useActiveSection
│   ├── utils/          scroll, helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js (see vite.config.ts)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── README.md
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the printed local URL in your browser.

## Production Build

```bash
npm run build
npm run preview
```

The production build outputs to the `dist/` directory.

## Content Editing Guide

All personal content lives in `src/data/` — edit these files to update the site without touching UI code:

| File | What it controls |
|---|---|
| `src/data/profile.js` | Name, role, tagline, email, GitHub, LinkedIn, resume path, availability status, hero text, about text, development process steps |
| `src/data/projects.js` | Project entries and their detail-page content |
| `src/data/skills.js` | Skill categories and individual skills |
| `src/data/experience.js` | Experience timeline entries |
| `src/data/education.js` | Education entries |
| `src/data/certifications.js` | Certifications and achievements |
| `src/data/navigation.js` | Nav sections, contact text, form service endpoint, site URL |

No other files need to change for routine content updates.

## How to Add a Project

1. Open `src/data/projects.js`.
2. Copy an existing project object and change its `id` (this becomes the URL: `/projects/<id>`).
3. Fill in `title`, `subtitle`, `category` (one of `web`, `ai`, `app`, `other`), `description`, `technologies`, `image`, and the detail-page fields (`overview`, `problem`, `solution`, `features`, `architecture`, `challenges`, `learnings`, `screenshots`).
4. Leave any field empty (`''` or `[]`) and that section is hidden automatically on the detail page — nothing is fabricated.
5. Remove the placeholder project entry when done.

## How to Replace the Resume

1. Delete `public/resume.pdf` (a placeholder file).
2. Copy your real resume PDF into `public/` and name it `resume.pdf`.
3. Or keep a different filename and update the `resume` path in `src/data/profile.js`.

## How to Replace Images

- Project thumbnails: place your image in `public/images/projects/` and set the `image` field on the project in `src/data/projects.js` (e.g. `/images/projects/my-project.webp`).
- Certificate images: place in `public/images/certificates/` and set the `image` field on the certification in `src/data/certifications.js`.
- Profile images: place in `public/images/profile/`.
- The current thumbnails use stock photos as placeholders — replace them with real product screenshots.

## GitHub Upload

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/<yourusername>/<repo-name>.git
git push -u origin main
```

## Cloudflare Pages Deployment

1. Push the repo to GitHub.
2. In Cloudflare Pages, create a new project connected to the repo.
3. Set build command: `npm run build`
4. Set build output directory: `dist`
5. Deploy. The included `public/_redirects` file enables SPA fallback so project detail routes work after deployment.

The site is a static build, so it also deploys as-is to Vercel or Netlify with default settings (Netlify also picks up `public/_redirects`).

## Contact Form Integration

The form is delivery-ready but honest: until a service is connected, it validates input and clearly tells the visitor email delivery isn't configured yet rather than pretending a message was sent.

To enable real delivery:

1. Create a free account with a form service (Formspree, Getform, Web3Forms, etc.).
2. Copy your form endpoint URL.
3. Open `src/data/navigation.js` and set `contact.endpoint` to that URL.
4. The form will POST name, email, subject, and message as JSON and show real success/error states.

Before deploying, also update:

- Placeholder site URLs (`https://your-site-url.com`) in `index.html` (canonical + OG/Twitter image URLs) and `public/sitemap.xml` / `public/robots.txt`.
- `src/data/profile.js` — email, GitHub, LinkedIn.

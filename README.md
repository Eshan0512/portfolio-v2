
# Developer Portfolio — V2

A modern, responsive personal portfolio showcasing my professional experience, technical skills, education and personal projects.

Built with Next.js, TypeScript and Tailwind CSS, with a focus on reusable components, responsive design, maintainability and user experience.

## Features

- Responsive design across mobile, tablet and desktop devices
- Light and dark themes with system preference detection
- Smooth scrolling and interactive navigation
- Scroll-triggered animations
- Reusable, data-driven project cards
- Interactive project screenshot lightbox
- Downloadable résumé
- Professional contact and social media links
- SEO metadata and custom favicon
- Programmatically generated Open Graph image

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application architecture |
| React | Component-based user interface |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Responsive styling |
| Motion | Animations and transitions |
| next-themes | Light and dark theme management |
| Lucide React | Interface icons |
| React Icons | Social media icons |
| Git & GitHub | Version control |

## Project Structure

```text
portfolio-v2/
├── public/
│   ├── images/
│   │   └── projects/
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── opengraph-image.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx
│   └── data/
│       └── projects.ts
├── package.json
└── README.md
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Eshan0512/portfolio-v2.git
cd portfolio-v2
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Code Quality

Run ESLint:

```bash
npx eslint .
```

The application has been tested across multiple viewport sizes and successfully validated using ESLint, TypeScript and the Next.js production build.

## Architecture

The application follows a modular, component-based architecture with separation of concerns between project data, presentation components and page composition.

Project information is maintained independently in a typed data source, allowing new projects to be added without modifying the underlying presentation logic.

## Previous Version

This portfolio is a complete redesign of my original portfolio, which was developed using HTML, CSS and JavaScript.

## Author

**Eshan Raikar**

Computer Science graduate with interests in software development, IT systems, application support, automation and artificial intelligence.

[GitHub](https://github.com/Eshan0512)

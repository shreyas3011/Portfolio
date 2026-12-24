# Shreyas Mahangade — Personal Portfolio

Personal portfolio website for **Shreyas Mahangade** (Artificial Intelligence & Data Science Graduate), built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Lucide Icons.

## Features

- **Dark-First Design**: Dark theme is enabled by default, with a theme toggle for visitors who prefer light mode.
- **Centralized Content Config**: All personal details, education, skills, projects, internships, and certifications live in `src/data/portfolio.ts`.
- **Resume Preview**: View the resume in full screen from the homepage and download it from the preview.
- **Project Case Studies**: Dedicated project breakdown pages at `/projects/[slug]`.
- **Education Page**: Academic background is available at `/education`.
- **Project Sections**: Add a `track` value of `Data Analytics` or `AI/ML` in `src/data/portfolio.ts` to choose where a project appears.
- **Navigation**: Page links are prefetched, with a keyboard-accessible command palette.

## Project Structure

```text
├── public/
│   └── resume/
│       └── shreyas_resume.pdf
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── certifications/page.tsx
│   │   ├── education/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── projects/
│   │   └── skills/page.tsx
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Projects.tsx
│   └── data/
│       └── portfolio.ts
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   Open https:localhost3030 in your browser.

3. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Updating Content

Edit `src/data/portfolio.ts` to update:
- Project GitHub repository links (`repositoryUrl`), live demo links (`demoUrl`), and screenshots (`thumbnail`)
- Certification verification links (`credentialUrl`)
- Skills, internships, or contact details

To update the resume preview and download, replace `public/resume/shreyas_resume.pdf` with the new PDF.

## Deployment

This project is Deployed on this link https://shreyasmahangade.vercel.app/

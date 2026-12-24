# Shreyas Mahangade — Personal Portfolio

Personal portfolio website for **Shreyas Mahangade** (Artificial Intelligence & Data Science Graduate), built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide Icons, and Framer Motion.

## Features

- **Editorial, Content-First Design**: Off-white paper palette (`#F9F9F8`), charcoal ink (`#18181B`), and restrained slate-blue accent (`#1E4E79`).
- **Centralized Content Config**: All personal details, education, skills, projects, internships, and certifications live in `src/data/portfolio.ts`.
- **Resume Integration**: Includes both a downloadable PDF (`public/Shreyas_Mahangade_Resume.pdf`) and a printable web resume view at `/resume`.
- **Project Case Studies**: Dedicated project breakdown pages at `/projects/[slug]`.
- **Accessibility & Motion**: Keyboard navigation, skip-to-content link, active-section indicator, and `prefers-reduced-motion` support.

## Project Structure

```text
├── public/
│   └── Shreyas_Mahangade_Resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── projects/[slug]/page.tsx
│   │   └── resume/page.tsx
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MotionSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PrintResumeButton.tsx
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
   Open [http://localhost:3000](http://localhost:3000) in your browser.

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

To use your original exported PDF file for the **Download Resume** button, replace `public/Shreyas_Mahangade_Resume.pdf` with your file keeping the same filename.

## Deployment

This project is ready for deployment on [Vercel](https://vercel.com) with zero required environment variables.

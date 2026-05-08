# Caio Balieiro Portfolio

Personal portfolio for Caio Balieiro Mariano, a Full Stack Developer focused on real-world systems with TypeScript, Node.js, Vue, React, and automation experience.

The site presents professional experience, featured projects, technologies, certificates, contact links, and localized resume downloads in Portuguese and English.

## Tech Stack

- Vue with Vite
- TypeScript
- Tailwind CSS
- Vue I18n
- VueUse Motion
- EmailJS
- Bun

## Features

- Responsive portfolio layout
- Portuguese and English language toggle
- Localized content for profile, experience, projects, skills, and certificates
- Locale-aware CV download
- Contact form powered by EmailJS
- GitHub project data integration

## Requirements

- Bun
- Node.js `^20.19.0` or `>=22.12.0`

## Getting Started

Install dependencies:

```sh
bun install
```

Start the development server:

```sh
bun dev
```

Build for production:

```sh
bun run build
```

Preview the production build locally:

```sh
bun run preview
```

## Scripts

- `bun dev`: starts the Vite development server
- `bun run build`: runs type-checking and creates the production build
- `bun run build-only`: creates the Vite production build
- `bun run type-check`: runs Vue TypeScript checks
- `bun run lint`: runs ESLint
- `bun run lint:fix`: runs ESLint with automatic fixes
- `bun run format`: formats the project with Prettier
- `bun run check`: runs ESLint fixes and Prettier formatting

## Environment Variables

The contact form uses EmailJS. Create the following variables in your local environment and in your hosting provider:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Vite only exposes frontend environment variables that start with `VITE_`.

## Project Structure

- `src/components`: Vue components, UI primitives, layout, and page sections
- `src/data`: portfolio data used by the sections
- `src/i18n`: language configuration and translation files
- `src/lib`: shared utilities
- `src/hooks`: reusable composables
- `public/cv`: resume PDFs served as static assets
- `public/projects`: static project images

## Resume Files

The application downloads the resume that matches the active language:

- Portuguese: `/cv/Curriculo_Caio_Balieiro.pdf`
- English: `/cv/caio_balieiro_resume_en.pdf`

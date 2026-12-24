# ByteBloom Studio

Marketing website for **ByteBloom Studio**, an independent creative technology and full-stack web & mobile development agency.

## Tech Stack

- **React 19** + **Vite**
- **React Router DOM** (multi-page routing)
- **Tailwind CSS v4**
- **Framer Motion** (animations & scroll transitions)
- **Lucide React** (icons)

## Pages & Routes

- `/` — Home (Hero & Studio Overview)
- `/services` — Services Bento & Technology Stack
- `/work` — Selected Projects, Clients & Testimonials
- `/about` — Studio Introduction & Why ByteBloom
- `/process` — 6-Step Development Process & Technology Stack
- `/contact` — Project Inquiry Form

## Project Structure

```text
src/
├── animations/   # Reusable Framer Motion variants
├── assets/       # Brand logo & hero visual assets
├── components/   # Reusable UI & section components
├── data/         # Centralized static data modules
├── hooks/        # Custom React hooks
├── layouts/      # Shared page layout wrapper
├── pages/        # Route-level page components
└── utils/        # Utility helpers
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local development server
- `npm run lint` — Run Oxlint across the codebase
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

# Velora Dev — Landing Page

> **Build. Innovate. Scale.**

A premium digital agency landing page showcasing Velora Dev's services, process, and team.

## Project Info

**Velora Dev** is a premium digital agency building modern websites, mobile apps, and scalable digital solutions.

## Tech Stack

This project is built with:

- [Vite](https://vitejs.dev/) — Fast build tooling
- [React](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- [shadcn/ui](https://ui.shadcn.com/) — Accessible component library
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) — Animation library

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or bun

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd velora-dev-landing-page

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`.

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── assets/          # Static assets (images, icons)
├── components/      # Reusable React components
│   ├── ui/          # shadcn/ui primitives
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── ProcessSection.tsx
│   ├── AboutSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── pages/           # Page-level components
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
└── main.tsx         # App entry point
```

## Deployment

Build the production bundle and deploy the `dist/` folder to any static hosting provider (Vercel, Netlify, Cloudflare Pages, etc.):

```sh
npm run build
```

---

© 2025 Velora Dev. All rights reserved.

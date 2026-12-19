# Sayam Kumtale — Developer Portfolio

A modern, animated, dark-mode personal developer portfolio built for **Sayam Kumtale** using React JS, Vite, Tailwind CSS, Framer Motion, and Lucide React Icons.

## Features

- **Premium Dark Mode Aesthetic**: Deep obsidian-navy surfaces, frosted glassmorphism cards, subtle architectural grid, ambient aurora glows, and electric purple / violet / blue accents.
- **Smooth Motion & Micro-Interactions**: Brief monogram intro loader, scroll-triggered reveals, typewriter role cycling, floating tech icons, spotlight glass cards, magnetic CTA buttons, scroll-linked experience timeline, active nav `layoutId` indicator, and desktop cursor-following glow. All motion respects `prefers-reduced-motion`.
- **Complete Portfolio Sections**: Hero, About Me, Technical Skills (with interactive category tabs), Featured Projects (with case-study preview modal), Professional Experience timeline, Education, and Contact.
- **Honest, Functional Flows**:
  - Real downloadable PDF resume at `public/Sayam_Kumtale_Resume.pdf`.
  - Configurable project links (`liveUrl` / `githubUrl`) — unavailable links are hidden cleanly.
  - Real email-based contact flow (`mailto:` pre-filled composer + copy-to-clipboard fallback), with optional direct HTTP delivery via `contactFormEndpoint`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Easy Configuration

Open `src/data/portfolio.js` to customize:

- `SITE_CONFIG.resumeUrl` — replace `public/Sayam_Kumtale_Resume.pdf` with your latest resume PDF.
- `SITE_CONFIG.contactFormEndpoint` — optionally add a Formspree endpoint URL for direct in-page form submissions.
- `PROJECTS[i].liveUrl` / `PROJECTS[i].githubUrl` — set real URLs when published; buttons appear automatically.

## Deployment

This project includes both `vercel.json` and `netlify.toml` and is ready for zero-config deployment:

- **Vercel**: Import the repo and click Deploy (build command: `npm run build`, output directory: `dist`).
- **Netlify**: Connect the repo and deploy (automatically uses `netlify.toml`).

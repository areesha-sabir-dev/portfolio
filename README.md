# Areesha Sabir · Portfolio

My personal portfolio: a one-page site with my two full-stack projects, skills, experience and contact links.

**Live site: https://areesha-sabir.vercel.app**

![First view of the portfolio](docs/portfolio.webp)

Built with React 19 and Vite. Fonts are bundled (Preahvihear and Figtree), so the site needs nothing from other servers.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Change the content

All the text (projects, skills, experience, links) is in `src/data.js`.
The skills and their logos are in `src/tech.js`, the drawings in `src/Art.jsx`, and the turning globe in `src/Globe.jsx`.
Screenshots are in `src/assets/shots/`, and the CV that the "Download CV" buttons give is `public/Areesha-Sabir-CV.pdf`.

## Put it online

Vercel builds the site from the `main` branch, so every push updates the live site.

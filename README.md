# Ishant Bhoyar — Portfolio

Personal portfolio of a full-stack developer and AI engineer: projects, experience, skills and contact, in a single-page React site with a dark and a light theme.

**Live site:** https://ishant-portfolio-sxef.onrender.com

> **Status:** this repository is the site that is currently deployed at the URL above.
> [ISHANT57/ishant-portfolio](https://github.com/ISHANT57/ishant-portfolio) is a newer, Neovim-style rebuild of the
> same portfolio. It is not deployed yet; until it is, this repository stays the live version.

![Home page](docs/screenshots/home.webp)

![Projects section](docs/screenshots/projects.webp)

## What is on the site

- **Hero, About, Experience, Skills and Achievements** — who I am, where I have worked and the tools I use.
- **A featured project and 12 project cards** — each with a screenshot, tech tags, and links to the live demo or source where they are public. Projects without a public repository or hosted demo say so on the card.
- **Live stats** — GitHub, LeetCode and the contribution calendar, fetched in the browser from public APIs every five minutes, with the last good values kept when a source is down. Handles live in `artifacts/portfolio/src/lib/liveStats.ts`; the GeeksforGeeks card is read through the `/gfg-api` rewrite.
- **Command palette** — press `Ctrl/⌘ + K` to jump to a section, copy the email address or switch theme.
- **Contact form** — posts to the small Express API in `artifacts/api-server` (see [Contact form](#contact-form)).
- **Dark and light themes** with a responsive layout.

## Built with

| Area | Tools |
| :-- | :-- |
| Front end | React, TypeScript, Vite, Tailwind CSS, Framer Motion, Radix UI |
| Back end | Node.js (Express 5) and MySQL in `artifacts/api-server` |
| Tooling | pnpm workspaces, TypeScript project references |
| Hosting | Render (static site, `render.yaml`); Netlify and Vercel configs are included as alternatives |

## Run it locally

You need Node.js 20 or newer and [pnpm](https://pnpm.io). The root `preinstall` script uses `sh`, so on Windows run the commands from Git Bash or WSL.

```bash
pnpm install
pnpm --filter @workspace/portfolio run dev        # http://localhost:3000
```

Other useful commands:

```bash
pnpm --filter @workspace/portfolio run typecheck  # TypeScript check
pnpm --filter @workspace/portfolio run build      # production build in artifacts/portfolio/dist/public
pnpm --filter @workspace/portfolio run serve      # preview the production build
```

Environment variables for the front end (all optional):

| Variable | Used for | Default |
| :-- | :-- | :-- |
| `PORT` | dev and preview server port | `3000` |
| `BASE_PATH` | URL prefix the site is served under | `/` |
| `VITE_API_URL` | base URL of the contact-form API | `http://localhost:5000` |

### Contact form

The form sends `POST /api/contact` to `VITE_API_URL`. The API saves each message in a `contacts` table in a local MySQL database named `portfolio`; the connection settings are set in `artifacts/api-server/src/lib/db.ts`, and the table definition is in [run.md](run.md).

```bash
pnpm --filter @workspace/api-server run dev       # http://localhost:5000 (PORT overrides it)
```

The Render deployment is a static site only and does not run this API, so the form on the live site cannot deliver messages.

## Repository layout

```
artifacts/portfolio       the website (React + Vite)
artifacts/api-server      the contact-form API (Express + MySQL)
artifacts/mockup-sandbox  design experiments
lib/                      shared packages (API spec, generated client and Zod schemas, DB)
docs/screenshots/         images used in this README
render.yaml               Render deployment
```

## Contact

GitHub [@ISHANT57](https://github.com/ISHANT57) · email and social links are on the live site.

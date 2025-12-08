# Filmorama

Filmorama is a polished, responsive Movie & TV discovery web application built with React and Vite. It integrates directly with The Movie Database (TMDB) API to provide live movie, TV show, and people data — including trending content, detailed pages, search, and charts powered by Chart.js.

This repository contains a production-ready frontend (no authentication) built using modern tools and best practices.

**Live demo:** (local deploy) — run locally following the instructions below.

**Highlights**
- Clean, Figma-like UI built with Tailwind CSS and Framer Motion animations
- TMDB-backed data for movies, TV shows, and people (no mock data)
- Multi-page routing with `react-router-dom`
- Global state with `zustand` (theme, search, filters)
- Chart-driven dashboard (Chart.js) showing genres, ratings, and movies-by-year
- Fully responsive design and dark/light themes

**Tech stack**
- React (JSX) + Vite
- Tailwind CSS, PostCSS, Autoprefixer
- Axios (TMDB API requests)
- Zustand (state management)
- React Router (routing)
- Chart.js + react-chartjs-2 (charts)
- Lucide React (icons)
- Framer Motion (animations)

**Important**: This app uses TMDB as the single data source. There is no login/authentication and no external mock APIs.

**Table of contents**
- **Features**
- **Prerequisites**
- **Quick start**
- **Environment / TMDB API key**
- **Project structure**
- **Scripts**
- **Deployment**
- **Customizations & Notes**
- **Troubleshooting**
- **Contributing**
- **License & Credits**

**Features (implemented)**
- Home: Hero, trending slider, popular, top-rated, upcoming sections
- Movies page: filters (genre, rating, year, sort), pagination
- TV Shows page: popular, top-rated, airing today
- Movie details: overview, trailer (if available), cast, images gallery, similar movies, rating
- TV show details: overview, seasons, cast, similar shows
- Actor details: biography, credits (movies/TV), images
- Search: multi-search for movies, TV shows, and people
- Genres: browse movies by genre
- Dashboard: Chart.js visualizations (popular genres, top-rated summary, movies by year)
- Shared components: `Navbar`, `Footer`, `MovieCard`, `MovieGrid`, `Slider`, `SearchBar`, `Pagination`, chart components

Prerequisites
- Node.js (>= 18 recommended)
- npm (or Yarn)

Quick start (PowerShell)

```powershell
cd C:\Users\AbdullahRagab\Desktop\Movie
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

Environment / TMDB API key
- The app consumes the TMDB REST API and requires an API key. You can provide it in one of two ways:
	- Recommended (env): create a `.env` file in the project root with `VITE_TMDB_API_KEY=your_tmdb_api_key` and update `src/constants/api.js` to pull from `import.meta.env.VITE_TMDB_API_KEY`.
	- Quick edit: replace the placeholder value in `src/constants/api.js` at `TMDB_API_KEY` with your key.

Important: Do NOT commit your secret API key to public repositories. Add `.env` to `.gitignore` (already configured).

Project structure (key folders)
- `src/api/` — API wrapper and TMDB endpoints (`tmdbApi.js`)
- `src/store/` — Zustand stores (`themeStore.js`, `searchStore.js`, `filtersStore.js`)
- `src/components/` — Reusable UI components (cards, grid, slider, pagination, search)
- `src/layouts/` — Application layouts (MainLayout)
- `src/pages/` — Application pages (Home, Movies, Shows, Details, Search, Genres)
- `src/pages/dashboard/` — Dashboard and Chart components
- `src/constants/` — API constants and configuration
- `src/utils/` — Helper utilities (formatters, debounce)
- `src/styles/` — Tailwind CSS entry and design tokens

Scripts
- `npm run dev` — Start Vite dev server (development)
- `npm run build` — Build production bundle (output: `dist`)
- `npm run preview` — Preview production build locally

Production & deployment
- The project builds to a static site (SPA) that can be deployed to platforms like Vercel, Netlify, or any static host. Typical flow:
	1. `npm run build` to generate `dist/`
	2. Deploy contents of `dist/` to your host

Performance & Security notes
- Use a server-side environment (or Vercel environment variables) to store your TMDB API key for production. Avoid embedding secrets into client-side code when possible.
- Consider server-side caching (or edge caching) to reduce TMDB requests and improve rate-limit behavior.

Customization
- Theme: The app has a dark/light theme controlled by `zustand` (`src/store/themeStore.js`). You can customize Tailwind variables in `tailwind.config.js` and `src/styles/index.css`.
- Add/remove TMDB endpoints in `src/api/tmdbApi.js`.

Troubleshooting
- If the dev server fails to start:
	- Ensure dependencies are installed: `npm install`
	- Check Node version: `node -v`
	- Inspect terminal errors and share the logs if you need help
- If API requests return 401/403: verify your TMDB API key and ensure it is enabled and correctly provided.

Contributing
- Contributions are welcome. Please open issues for bugs or feature requests. For code changes, create a pull request with clear descriptions and tests where appropriate.

License & credits
- This project is provided as-is for learning/portfolio use. Replace or add a license file as needed for your project.
- Data provided by The Movie Database (TMDB): https://www.themoviedb.org

Contact
- Built by the project owner. For questions, debugging help, or improvements, open an issue in this repository.

---

Thank you for using Filmorama — a responsive, modern movie discovery frontend powered by TMDB.


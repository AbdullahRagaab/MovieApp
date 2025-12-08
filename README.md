# MovieFlix - Vite + React + Tailwind Movie App

This project is a Movie Web App using the TMDB API. It uses React, Vite, Tailwind CSS, Axios, Zustand, React Router, Chart.js, and Lucide React icons.

Features:
- Home page with hero, trending slider, popular/top-rated/upcoming sections
- Movies page with filters (genre, rating, year, sort) and pagination
- TV shows page (popular, top-rated, airing today)
- Movie and TV show detail pages (overview, cast, similar, images)
- Actor detail page
- Search page (movies, shows, actors)
- Genres page to browse by genre
- Dashboard with charts (uses TMDB data)
- Dark / Light theme via Zustand

Run locally (PowerShell):

```powershell
npm install
npm run dev
```

Notes:
- You must provide a TMDB API key in `src/constants/api.js`. The file currently contains a placeholder; replace `TMDB_API_KEY` if needed.
- This project uses JSX files (no TypeScript).


# Filmorama

A responsive movie and TV discovery app built with React and Vite. It uses live data from [The Movie Database (TMDB)](https://www.themoviedb.org) API: trending and popular titles, filters, details, cast, search and charts.

**Live demo:** https://abdullah-filmorama-app.vercel.app

## Screenshots

| | |
| --- | --- |
| ![Movies, top rated](docs/screenshots/movies-top-rated.png)<br>Movies with filters and sorting | ![Movie details](docs/screenshots/movie-details.png)<br>Movie details with linked cast |
| ![Search](docs/screenshots/search.png)<br>Search across people, movies and shows | ![Dashboard](docs/screenshots/dashboard.png)<br>Dashboard |

## Features

- Home with a featured title, trending slider, and popular, top rated and upcoming rows
- Movies: filter by genre, rating and year, sort by trending, top rated (with a minimum vote count), newest or highest grossing, paginated
- TV Shows: popular, top rated and airing today
- Movie and TV details: overview, rating, runtime, cast, similar titles, seasons
- Actor pages: biography, known for, photos. Cast members link to their page
- Search across movies, TV shows and people, with pagination
- Browse by genre
- Dashboard with Chart.js charts (release years, genres and ratings of popular movies)
- Dark and light theme, saved between visits
- Loading skeletons and error messages with a retry button
- Direct links and page refresh work on every route

## Stack

- React 18, Vite, React Router
- Tailwind CSS, Framer Motion, Lucide icons
- Zustand for state (theme, search history, filters)
- Axios for TMDB requests
- Chart.js with react-chartjs-2

## Run locally

You need Node.js 18 or newer and a free TMDB API key (v3).

```bash
git clone https://github.com/AbdullahRagaab/MovieApp.git
cd MovieApp
npm install
echo "VITE_TMDB_API_KEY=your_tmdb_v3_key" > .env
npm run dev
```

Open http://localhost:5173.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
  api/          TMDB requests
  components/   Navbar, Footer, MovieCard, MovieGrid, Slider, SearchBar, Pagination, ErrorState
  constants/    API settings, sort and filter options
  layouts/      Page layout
  pages/        Home, Movies, Shows, details, Actor, Search, Genres, Dashboard
  store/        Zustand stores
  utils/        Helpers
```

## Deploy

The app is deployed on Vercel. Set `VITE_TMDB_API_KEY` in the project settings. `vercel.json` rewrites all routes to `index.html` so deep links and refresh work.

## Credits

Data and images are provided by [TMDB](https://www.themoviedb.org). This product uses the TMDB API but is not endorsed or certified by TMDB.

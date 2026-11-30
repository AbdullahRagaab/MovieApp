# Filmorama

A responsive movie and TV discovery app built with React and Vite. It uses live data from [The Movie Database (TMDB)](https://www.themoviedb.org) API: trending and popular titles, filters, details, cast, search and charts.

**Live demo:** https://abdullah-filmorama-app.vercel.app

## Screenshots

| | |
| --- | --- |
| ![Movies, top rated](docs/screenshots/movies-top-rated.png)<br>Movies with filters and sorting | ![Movie details](docs/screenshots/movie-details.png)<br>Movie details with linked cast |
| ![Search](docs/screenshots/search.png)<br>Search across people, movies and shows | ![Dashboard](docs/screenshots/dashboard.png)<br>Dashboard |
| ![Watchlist](docs/screenshots/watchlist.png)<br>Watchlist saved in the browser | |

## Features

- Home with a featured title, trending slider, and popular, top rated and upcoming rows
- Movies: filter by genre, rating and year, sort by trending, top rated (with a minimum vote count), newest or highest grossing, paginated. Filters, sort and page live in the URL (for example `/movies?genres=28&year=2020&page=2`), so a filtered view can be shared, survives a refresh and works with the back button
- TV Shows: popular, top rated and airing today
- Movie and TV details: overview, rating, runtime, cast, similar titles, seasons
- Actor pages: biography, known for, photos. Cast members link to their page
- Search across movies, TV shows and people, with pagination
- Trailers: a Watch trailer button on movie and show pages opens the official YouTube trailer (or teaser) in a window. It is hidden when TMDB has none
- Browse by genre
- Watchlist: save movies and shows with the bookmark button on cards and detail pages. The list is stored in this browser (localStorage), so it is not synced between devices
- Dashboard with Chart.js charts (release years, genres and ratings of popular movies)
- Dark and light theme, saved between visits
- Works on phones: a menu button replaces the top links on small screens
- Accessibility basics: skip link, labelled controls, current page marked in the menu, keyboard focus on cards and the trailer window
- Page titles per page, plus description and share-preview tags
- Loading skeletons and error messages with a retry button
- Direct links and page refresh work on every route

## Stack

- React 18, Vite, React Router
- Tailwind CSS, Framer Motion, Lucide icons
- Zustand for state (theme, search history, watchlist)
- Axios for TMDB requests, sent through a small Vercel function that keeps the API key on the server
- Chart.js with react-chartjs-2

## Run locally

You need Node.js 18 or newer and a free TMDB API key (v3).

```bash
git clone https://github.com/AbdullahRagaab/MovieApp.git
cd MovieApp
npm install
echo "TMDB_API_KEY=your_tmdb_v3_key" > .env
npm run dev
```

Open http://localhost:5173.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Check the code with ESLint |
| `npm test` | Run the unit and component tests (Vitest, React Testing Library) |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Tests and CI

`npm test` runs the Vitest suite: URL filter parsing, the watchlist store (including corrupt storage), the watchlist button, the trailer picker and window, the Watchlist page and the Movies page with a mocked TMDB API. GitHub Actions (`.github/workflows/ci.yml`) runs lint, the tests and a production build on every push to `main` and on pull requests. Tests use mocked data, so no TMDB key is needed.

## Project structure

```
src/
  api/          TMDB requests
  components/   Navbar, Footer, MovieCard, MovieGrid, Slider, SearchBar, Pagination, ErrorState
  constants/    API settings, sort and filter options
  layouts/      Page layout
  pages/        Home, Movies, Shows, details, Actor, Search, Genres, Watchlist, Dashboard
  store/        Zustand stores
  utils/        Helpers
```

## Deploy

The app is deployed on Vercel. Set `TMDB_API_KEY` (a TMDB v3 key) in the project settings. It is used only by the serverless function in `api/tmdb.js`, which forwards requests to TMDB and adds the key on the server, so the key is not in the browser bundle. In development, Vite proxies `/api/tmdb` the same way. `vercel.json` rewrites all routes to `index.html` so deep links and refresh work.

## Credits

Data and images are provided by [TMDB](https://www.themoviedb.org). This product uses the TMDB API but is not endorsed or certified by TMDB.

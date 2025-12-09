# Filmorama

Filmorama is a polished, responsive Movie & TV discovery web application built with React and Vite. It integrates directly with The Movie Database (TMDB) API to provide live movie, TV show, and people data — including trending content, detailed pages, search, and charts powered by Chart.js.

This repository contains a production-ready frontend (no authentication) built using modern tools and best practices.

**Live demo:** (https://abdullah-filmorama-app.vercel.app/).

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

---

<img width="1363" height="647" alt="Image" src="https://github.com/user-attachments/assets/92a8e6e4-08fe-48a8-8072-db5f748aa8e2" />

<img width="1356" height="642" alt="Image" src="https://github.com/user-attachments/assets/dc70da95-f424-478d-949b-d22c3ca215eb" />

<img width="1343" height="634" alt="Image" src="https://github.com/user-attachments/assets/78fd235a-0bb1-40fb-a1aa-b11c35485872" />

<img width="1344" height="626" alt="Image" src="https://github.com/user-attachments/assets/e68da25c-e50e-43c9-8281-be129e014e19" />

<img width="1339" height="624" alt="Image" src="https://github.com/user-attachments/assets/ba47215d-b233-4f03-af2e-6182dede4a7b" />

<img width="1336" height="629" alt="Image" src="https://github.com/user-attachments/assets/a9254523-e2a2-4ded-8a50-d4f1f3035b2b" />

<img width="1340" height="634" alt="Image" src="https://github.com/user-attachments/assets/92027c10-8fe5-4e2b-a224-c4fb8a554e15" />

<img width="1329" height="625" alt="Image" src="https://github.com/user-attachments/assets/c00791e8-0530-40b0-8857-fca0781d41d1" />

<img width="1340" height="636" alt="Image" src="https://github.com/user-attachments/assets/266c4e96-bd2f-423e-bcdd-90d704bbecdc" />

<img width="1343" height="632" alt="Image" src="https://github.com/user-attachments/assets/b669dbb8-7563-4cae-a4c0-a1209eafecc6" />

<img width="1329" height="627" alt="Image" src="https://github.com/user-attachments/assets/a4be7ed5-79ca-4964-baed-596357dc8be7" />

# SmartChef

A mobile cooking assistant: a catalog of dishes with ingredients, favorite recipes, a grocery cart, nutrition statistics and an AI recipe generator that cooks up something from what you already have.

<p align="center">
  <img src="docs/screenshots/home.jpg" width="24%" alt="Home screen with the dish of the moment and the cooking timer">
  <img src="docs/screenshots/dish.jpg" width="24%" alt="Recipe with nutrients and ingredients">
  <img src="docs/screenshots/cart.jpg" width="24%" alt="Cart with the AI recipe generator and the ingredients list">
  <img src="docs/screenshots/statistics.jpg" width="24%" alt="Statistics with calories by day">
</p>

## Features

- **AI recipes** — invent a recipe from the ingredients in your cart (Groq); replies in the language of your request
- **Dish of the moment** — the home screen suggests a dish for the current meal, with another idea one tap away
- **Cooking timer filter** — set the dial to 15, 30 or 45 minutes to see what fits
- **Search** — live search by dish or ingredient, with category, time and sorting
- **Favorites** — save dishes to your profile and get similar ones
- **Ingredient cart** — add everything a dish needs, change quantities, see other dishes that use the same ingredients
- **Statistics** — calories by day, protein, fat and carbs over a selected period
- **Account** — sign up and log in (JWT), profile photo
- **Responsive layout** — bottom tabs on phones, side navigation and wider grids on tablets and desktops
- **Motion** — animations answer user actions and switch off with the system reduce motion setting

## Versions

| Version | Written | What is in it |
|---|---|---|
| [v2.0.0](https://github.com/NewJong/smartchef/tree/v2.0.0) | December 2026 | Current version: new design, animations, AI recipes first in the cart |
| [v1.0.3](https://github.com/NewJong/smartchef/tree/v1.0.3) | December 2026 | Shared components, responsive layout for phones, tablets and desktops |
| [v1.0.2](https://github.com/NewJong/smartchef/tree/v1.0.2) | December 2026 | Refactored backend, stricter access checks, faster ingredient queries |
| [v1.0.1](https://github.com/NewJong/smartchef/tree/v1.0.1) | December 2026 | Mobile layout and statistics fixes, images served separately from the dish list |
| [v1.0.0](https://github.com/NewJong/smartchef/tree/v1.0.0) | spring 2025 | The original app, written by a team |

Every version is also on the [releases page](https://github.com/NewJong/smartchef/releases) with its source code as an archive.

### What v1.0.0 looked like

<p align="center">
  <img src="docs/screenshots/v1-home.jpg" width="24%" alt="Home screen of the first version">
  <img src="docs/screenshots/v1-search.jpg" width="24%" alt="Search screen of the first version">
</p>

### v2.0.0 on a desktop

<p align="center">
  <img src="docs/screenshots/desktop.jpg" width="80%" alt="Home screen on a desktop">
</p>

## Tech stack

| Part | Technologies |
|---|---|
| `frontend/` | React Native, Expo (Expo Router), TypeScript, Jest |
| `backend/` | Go, Fiber, GORM, SQLite, JWT, Swagger |

## Getting started

### Backend

```bash
cd backend
cp .env.example .env
go run .
```

The API starts on `http://localhost:8888`, docs at `http://localhost:8888/swagger/`. The SQLite database is created automatically.

| Variable | Default | Description |
|---|---|---|
| `SERVER_PORT` | `8888` | API port |
| `JWT_SECRET` | development secret | Key that signs tokens, set your own |
| `DB_PATH` | `foodapp.db` | SQLite file |

### Frontend

```bash
cd frontend
cp .env.example .env   # put your Groq API key here
npm install
npx expo start
```

| Variable | Default | Description |
|---|---|---|
| `EXPO_PUBLIC_GROQ_API_KEY` | — | Groq key for AI recipes |
| `EXPO_PUBLIC_API_URL` | port 8888 on the host that serves the app | API address |

`EXPO_PUBLIC_*` values end up in the client bundle, so use a separate key with limits.

Tests and type check:

```bash
npx jest
npx tsc --noEmit
```

`npx expo export --platform web` builds a single-page app into `dist/`; the hosting has to serve `index.html` for unknown paths.

## Project structure

```
backend/
  config/ database/     settings, connection, migrations
  routes/ middleware/   endpoints, JWT check
  handlers/ service/    HTTP handlers, shared queries
  models/ docs/         GORM models, generated Swagger
frontend/
  app/                  screens (Expo Router)
  components/ui/        building blocks: Screen, Section, Sheet, Tappable, Photo
  components/dishes/    dish card, grid, suggestions
  components/Modals/    dish, statistics, settings, log in
  hooks/                data loading, auth, cart, favorites, animations
  utils/ constants/     API client, filters, statistics, theme
  assets/fonts/         Yanone Kaffeesatz and Onest (SIL Open Font License)
docs/screenshots/       pictures for this page
```

## API overview

Endpoints marked with 🔒 need an `Authorization: Bearer <token>` header. The user is always taken from the token.

| Method | Path | Description |
|---|---|---|
| POST | `/users/register`, `/users/login` | Sign up, log in |
| GET | `/users/profile` 🔒 | Current user profile |
| PUT | `/users/profile/image` 🔒 | Change profile photo |
| DELETE | `/users/delete/:user_id` 🔒 | Delete your own account |
| GET | `/dishes`, `/dishes/category?q=`, `/dishes/search?q=` | Dishes |
| GET | `/dishes-ingredients/:dish_id` | Ingredients of a dish |
| GET | `/images/dish/:id`, `/images/ingredient/:id` | Images |
| GET/POST/DELETE | `/favorites-dishes/*` 🔒 | Favorites |
| GET/POST/PUT/DELETE | `/cart/*` 🔒 | Cart |
| GET/POST/DELETE | `/statistics/*` 🔒 | Nutrition statistics |

Errors come back as `{"error": "message"}`.

# SmartChef

A mobile cooking assistant: a catalog of dishes with ingredients, favorite recipes, a grocery cart, nutrition statistics and an AI recipe generator that cooks up something from what you already have.

## Features

- **Dish catalog** — browse by category, search by name, see ingredients and nutrients of every dish
- **Favorites** — save dishes to your profile
- **Ingredient cart** — add products from dishes, change quantities
- **AI recipes** — generate a recipe from the ingredients in your cart (Groq, Llama 3); replies in the language of your request
- **Statistics** — track eaten dishes over a selected period, with charts
- **Account** — sign up and log in (JWT), profile photo
- **Responsive layout** — bottom tabs and carousels on phones, side navigation and grids on tablets and desktops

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
  components/ui/        layout blocks: Screen, Grid, Shelf, ScreenModal
  components/dishes/    dish cards and grids
  components/Modals/    dish, cart, statistics, settings, sign in
  hooks/                data loading, auth, favorites, breakpoints
  utils/ constants/     API client, sorting, theme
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

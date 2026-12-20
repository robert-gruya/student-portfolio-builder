# Student Portfolio Builder

A full-stack application where a student creates a portfolio and sees it
change in a live preview. The React client talks to a local Express API, and
the data is stored in PostgreSQL with Prisma.

This is the Year 3 web project, topic 19 (Student Portfolio Builder). The
first, frontend-only version is kept at the Git tag
[`v1-frontend`](../../tree/v1-frontend).

## Purpose

In previous years I made my own portfolio in HTML and CSS, and every change
meant editing code. This app lets a student fill in forms instead: profile,
skills, education, projects and links. The app shows the result as a clean,
responsive portfolio, and keeps it in a database.

## Main features

- Edit the profile with **Save** and **Discard**; the preview shows the
  unsaved changes while typing.
- Add, edit, delete and reorder skills, education entries, projects and
  links. The order is saved in one database transaction.
- Search, filter by technology, sort and paginate projects.
- Four colour palettes and three typography options, stored in the database.
- Export the portfolio as a JSON file and import it back. Invalid files are
  rejected before anything is written.
- Reset to the sample portfolio or to an empty portfolio.
- Loading, empty, success, validation, conflict, not-found and server-error
  states.
- A not-found page for wrong URLs.

## Technologies

- **Client:** React 19, Vite, React Router 8, Material UI
- **Server:** Node.js, Express 5, Zod (validation)
- **Database:** PostgreSQL 19 in Docker, Prisma 7
- **Tests:** Vitest and Supertest

## Requirements

- Node.js 22.22 or newer and npm
- Docker Desktop (running)

## Setup

Run these commands in the project root.

1. **Start PostgreSQL.** The first start also creates the test database.

   ```bash
   docker compose up -d
   ```

   Wait until `docker compose ps` shows the container as `healthy`.

2. **Install the dependencies** (root, client and server).

   ```bash
   npm install
   ```

3. **Create the server environment file** and check `DATABASE_URL` and
   `TEST_DATABASE_URL`. The example values match `compose.yaml`.

   ```bash
   # Windows PowerShell
   Copy-Item server/.env.example server/.env

   # macOS / Linux
   cp server/.env.example server/.env
   ```

4. **Apply the migrations** (this also generates the Prisma client).

   ```bash
   npm run db:migrate
   ```

5. **Create the sample portfolio** and check that it appears.

   ```bash
   npm run db:seed
   ```

   You can open the tables with `npm run db:studio -w server`.

6. **Start the client and the server together.**

   ```bash
   npm run dev
   ```

   Open http://localhost:5173. The API runs on http://localhost:3000, and
   Vite forwards `/api` requests to it.

## Available scripts (root)

| Script | What it does |
|--------|--------------|
| `npm run dev` | Starts the API and the client together |
| `npm run db:migrate` | Applies the committed migrations and generates the Prisma client |
| `npm run db:seed` | Replaces the portfolio with the sample portfolio |
| `npm test` | Runs the API tests on the test database |
| `npm run lint` | Checks the client code with ESLint |
| `npm run build` | Creates the production build of the client in `client/dist` |

Other useful commands: `npm run db:studio -w server` (Prisma Studio) and
`npm run start -w server` (API without watch mode).

## Stopping the services

- Stop the client and the API with **Ctrl + C** in the terminal.
- Stop the database with `docker compose stop`. The data is kept.
- `docker compose down` removes the container but keeps the data volume.

## Resetting the development data

- **Safe:** `npm run db:seed`, or **Reset** on the Import & Export page. Only
  the portfolio is replaced.
- **Complete reset (deletes all data):** `docker compose down -v`, then
  repeat setup steps 1, 4 and 5. The `-v` option deletes the database volume,
  so use it only when you want an empty database.

## Running the tests

```bash
npm test
```

The tests use the separate database `portfolio_test`
(`TEST_DATABASE_URL`). They apply the migrations, empty the tables before
every test and never use the development database. Docker must be running.

## Production build

```bash
npm run build
```

The client is built into `client/dist`. To try the built client, start the
API with `npm run start -w server` and run `npm run preview -w client`.
Deployment is outside the scope of this project.

## Data source

- **PostgreSQL** through the local Express API. Tables: `profiles`,
  `theme_preferences`, `skills`, `education_entries`, `portfolio_projects`,
  `portfolio_links`.
- **Seed data:** `server/prisma/sample-portfolio.json`.
- **JSON files:** export and import through `/api/portfolio/export` and
  `/api/portfolio/import`.
- No public API is used.
- The browser does not store portfolio data.

## API overview

All endpoints are under `/api`. The full contract (inputs, responses and
errors) is in [`docs/plan.md`](docs/plan.md), section F3.

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/portfolio` | The whole portfolio (preview) |
| PUT | `/api/portfolio/profile`, `/api/portfolio/theme` | Save the profile or the theme |
| GET, POST | `/api/portfolio/{section}` | List or create entries (`skills`, `education`, `projects`, `links`) |
| GET, PATCH, DELETE | `/api/portfolio/{section}/:id` | Read, update or delete one entry |
| PUT | `/api/portfolio/{section}/order` | Save a new order (transaction) |
| GET | `/api/portfolio/projects?search=&technology=&sort=&page=&pageSize=` | Search projects |
| GET, POST | `/api/portfolio/export`, `/api/portfolio/import` | Export or import JSON |
| POST | `/api/portfolio/reset` | Reset to sample or empty data |

Example requests for every endpoint are in `server/requests.http` (VS Code
REST Client extension).

## Project structure

```
client/                 Vite + React application
  src/api/              request layer (fetch functions, ApiError)
  src/components/       reusable interface elements
  src/context/          portfolio context, provider and reducer
  src/hooks/            usePortfolio, useReorder, useProjectSearch
  src/pages/            route-level screens
  src/theme/            colour palettes, fonts and the Material UI theme
  src/utils/            validation and form helpers
server/                 Express API
  prisma/               schema, migrations, seed script and sample data
  src/routes/           thin route handlers
  src/validation/       Zod schemas and parameter parsers
  src/services/         business rules and Prisma queries
  src/middleware/       not-found and centralized error handlers
  tests/                Vitest + Supertest tests
docker/                 script that creates the test database
docs/                   plan, wireframes and screenshots
compose.yaml            PostgreSQL in Docker
```

## Known limitations

- Local, single-user application without login.
- One portfolio and one template; only the colours and the font can change.
- Profile photos can only be added as a link to an image.
- Unsaved profile changes are lost if the user leaves the editor page.
- The technology filter matches a technology exactly as written in the
  project (for example "React", not "react").
- Only the API has automated tests; the client was tested manually (see
  `docs/plan.md`).
- The server runs TypeScript files with `tsx`, without a separate type check
  or build step.
- Dark mode (optional in the plan) was not implemented.
- When a dialog opens, Chrome may show a warning about `aria-hidden` in the
  console. It comes from Material UI applying `aria-hidden` to the page a
  moment before moving the focus into the dialog; the focus then moves
  correctly.
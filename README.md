# Student Portfolio Builder

A React application where students create a simple portfolio and see it
change immediately in a live preview. The portfolio is saved in the browser
and can be exported or imported as a JSON file.

## Purpose

In previous years I made my own portfolio in HTML and CSS, and every change
meant editing code. This app lets a student fill in forms instead: profile,
skills, education, projects and links. The app shows the result as a clean,
responsive portfolio. It was built for the Year 3 web project
(topic 19, Student Portfolio Builder).

## Main features

- Edit profile details (name, headline, bio, email, location, optional photo
  link). If there is no photo, the student's initials are shown.
- Add, edit and delete skills (with level), education entries, projects and
  links. Entries are edited in dialogs with validation.
- Live preview next to the editor on desktop, and an Edit / Preview switch on
  mobile.
- A separate full-page preview of the portfolio.
- Four colour palettes and three typography options.
- Automatic saving in localStorage, with a saving status in the editor.
- Export the portfolio as a JSON file and import it back, with clear error
  messages for wrong files.
- Reset to sample data or to an empty portfolio, with confirmation.
- A not-found page for wrong URLs.

## Technologies

- React 19 with Vite
- React Router 8 (declarative mode)
- Material UI with Emotion and Material icons
- Fonts installed locally with Fontsource (Roboto, Merriweather, Nunito)

## Setup

Requirements: Node.js 22.22 or newer (React Router 8 needs it) and npm.

```bash
git clone <repository-url>
cd student-portfolio-builder
npm install
npm run dev
```

Then open the local address shown in the terminal (usually
http://localhost:5173).

## Available scripts

| Script | What it does |
|--------|--------------|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint (including the React Hooks rules) |

## Data source

- **Bundled JSON (read-only):** `src/data/samplePortfolio.json` (example
  portfolio) and `src/data/emptyPortfolio.json` (empty structure).
- **localStorage:** the portfolio the user creates is saved under the key
  `spb-portfolio-v1`.
- **JSON files:** export and import through the Import & Export page.
- No public API, no backend and no environment variables are used, so there
  is no `.env.example` file.

## Project structure

```
src/
  components/   reusable interface elements
  pages/        route-level screens
  context/      portfolio context, provider and reducer
  hooks/        useLocalStorage, usePortfolio
  services/     export, import and checking of portfolio files
  utils/        form validation and form value conversions
  data/         bundled JSON data
  theme/        colour palettes, fonts and the Material UI theme
docs/
  plan.md       project plan, changes during development and evidence
  wireframes/   early sketches made in draw.io
  screenshots/  desktop, mobile and Lighthouse screenshots
```

## Known limitations

- Data is saved only in the current browser. To move the portfolio to
  another computer, the user has to export and import the JSON file.
- Profile photos can only be added as a link to an image on the internet;
  uploading images is not supported, because images would take too much
  space in localStorage.
- There is one portfolio template; the user can only change the colours and
  the font.
- Changes made in another browser tab are not shown until the page is
  reloaded.
- The optional features from the plan (reordering entries, dark mode) were
  not implemented.
- The app was tested manually (see `docs/plan.md`, section 9); there are no
  automated tests.
- When a dialog opens, Chrome may show a warning about `aria-hidden` in the
  console. It comes from Material UI applying `aria-hidden` to the page a
  moment before moving the focus into the dialog; the focus then moves
  correctly, so the dialog stays accessible.

## Use of AI

I used an AI assistant (Claude) to help me plan the project, explain
concepts and write parts of the code. I reviewed, tested and adapted all
the code, and I can explain how it works.
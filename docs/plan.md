# Project Plan — Student Portfolio Builder

## 1. Initial idea

### Problem
In previous years I made my own portfolio in HTML and CSS. Every time I
wanted to add a new project or change some details, I had to edit the code.
It would have been easier to have one place where I just fill in my
information and the portfolio is created for me.

### Intended users
IT students who want a simple portfolio to show their projects and skills.
For now I focus only on IT students, because the sections (skills, projects,
links such as GitHub) fit them best.

### Project goals
- A student can add, edit and delete their projects.
- A student can configure details about themselves: name, short
  description, skills, education and links.
- The student sees the portfolio change immediately while editing
  (live preview).
- The data stays saved in the browser and can be exported and imported
  as a JSON file.

### Why I chose this idea
I chose this project because it seemed interesting to me and it is
connected to something I already did: my own portfolio from previous years.
Now I can build the same idea in React, as a tool that creates portfolios
for other students.

## 2. Scope

### Must-have features
These features come from the project brief and must work in the final
version:
- Edit profile details (name, headline, short bio, email, location and an
  optional photo link). If there is no photo, the portfolio shows the
  student's initials instead.
- Add, edit and delete skills, education entries, links and projects.
- Live preview: the portfolio updates immediately while I edit.
- A separate preview page that shows the full portfolio.
- Choose from a limited set of colours and typography options.
- Save the data automatically in localStorage.
- Export the portfolio data as a JSON file and import it back.
- A useful not-found page for wrong URLs.

### Optional features (only if there is time)
- Change the order of entries (move up / move down).
- Dark mode.

### Deliberately left out
- Authentication, payments, chat and a custom backend (not allowed by
  the brief).
- More than one template or a full website generator. The brief asks for
  one carefully designed template and a few theme choices.
- A public API. All the content is written by the user, so the app does
  not need external data.
- Uploading images from the computer. Images would take too much space in
  localStorage, so a photo link is used instead.
- Making every screen configurable. I want to focus on the main user
  journey: edit, preview, save.

## 3. User journey

The main tasks a user should be able to complete from start to finish:

1. The user opens the app and sees a home page that explains what the app
   does.
2. The user chooses to start with sample data (an example portfolio they
   can change) or with an empty portfolio. If they already have saved data,
   they can continue editing it.
3. The user fills in the profile and sees the preview update while typing.
4. The user adds skills, education entries, projects and links. If a field
   is wrong or missing, a message explains what to fix.
5. The user chooses the colours and the font of the portfolio.
6. The user opens the preview page to see the full portfolio, also on a
   phone-sized screen.
7. The user exports the portfolio as a JSON file, as a backup.
8. Later, on another computer or browser, the user imports the JSON file
   and continues editing.

### Edge case
If the user imports a wrong file (not JSON, or JSON with the wrong
structure), the app shows a clear error message and the current portfolio
is not changed.

## 4. Application structure

### Routes

| Path       | Page           | Responsibility |
|------------|----------------|----------------|
| `/`        | HomePage       | Explains the app. The user starts with sample data, starts with an empty portfolio or continues editing. |
| `/editor`  | EditorPage     | All the forms (profile, skills, education, projects, links, appearance) and the live preview next to them. |
| `/preview` | PreviewPage    | The full portfolio, read-only. |
| `/data`    | DataPage       | Export the portfolio as JSON, import a JSON file and reset the portfolio. |
| `*`        | NotFoundPage   | Shown for any wrong URL, with links back to Home and Editor. |

There are four main routes plus the not-found page, so the app stays within
the 3–5 routes required by the brief. Import and export have their own page
to keep the editor simple. The colour and font options are inside the
editor, so the user can see the change in the preview immediately.

### Editor layout
The editor uses tabs: Profile, Skills, Education, Projects, Links and
Appearance. Only one section is visible at a time. Profile fields are edited
directly in their tab and the preview updates while typing. Education
entries, projects and links are added and edited in a dialog with Save and
Cancel buttons, and the preview updates when the user saves. Skills are
short, so they are added from a small field and shown as chips.

### Reusable components

| Component | Responsibility | Main props |
|-----------|----------------|------------|
| AppLayout | Page frame: header, navigation and main content | children |
| AppHeader | App title and navigation links (a menu on small screens) | — |
| TabPanel | Shows the content of one editor tab and connects it to its tab button | value, index, children |
| ProfileForm | Fields for the profile; the preview updates while typing | profile, onChange |
| SkillsEditor | Add skills with a small field and remove them as chips | skills, onAdd, onRemove |
| EntryList | List of entries (education, projects or links) with Edit and Delete buttons | items, renderItem, onEdit, onDelete, emptyMessage |
| FormDialog | Dialog with a title and Save / Cancel buttons, used for all entry forms | open, title, onClose, onSubmit, children |
| EducationForm | Fields for one education entry | values, errors, onChange |
| ProjectForm | Fields for one project | values, errors, onChange |
| LinkForm | Fields for one link | values, errors, onChange |
| ThemePicker | Choose the colour palette and the font | theme, onChange |
| PortfolioPreview | The portfolio template. Used in the editor (live preview) and on the preview page | portfolio |
| ProfileAvatar | Shows the photo from the link, or the initials if there is no photo | fullName, photoUrl |
| ProjectCard | One project inside the portfolio | project |
| EmptyState | Message and an optional button when a list is empty | message, actionLabel, onAction |
| ConfirmDialog | Asks for confirmation before deleting, resetting or importing over existing data | open, title, message, onConfirm, onCancel |
| FileImportButton | Button that opens the file picker for .json files | onFileSelected, disabled |

PortfolioPreview is the most important reusable component: the same template
is shown next to the editor and on the preview page. FormDialog is reused by
the education, project and link forms, so all of them look and behave the
same way.

### Shared state

The portfolio data is needed by the editor, the preview page, the import and
export page and the Material UI theme (colours and font). Passing it through
props on every level would be hard to follow, so it is kept in a
**PortfolioContext** and managed with **useReducer**.

Components do not change the portfolio directly. They dispatch actions and
the reducer returns a new portfolio object:
- `UPDATE_PROFILE`
- `ADD_ITEM`, `UPDATE_ITEM`, `REMOVE_ITEM` (for skills, education, projects
  and links)
- `SET_THEME`
- `IMPORT_PORTFOLIO`
- `RESET_PORTFOLIO` (to sample data or to an empty portfolio)

Every action returns a new object (using spread syntax, `map` and `filter`).
The old state is never changed.

Local state stays inside a component when only that component needs it, for
example the selected editor tab or the values typed in a dialog before the
user presses Save.

### Custom Hooks
- `useLocalStorage(key, initialValue)` reads the saved value when the app
  starts, saves it again every time it changes and handles errors (for
  example when localStorage is full or not available). It is generic and
  can be reused.
- `usePortfolio()` returns the data and the dispatch function from the
  context. It shows a clear error if it is used outside the provider.

### Folder structure

```
src/
  components/   reusable interface elements (AppHeader, EntryList, FormDialog...)
  pages/        route-level screens (HomePage, EditorPage, PreviewPage, DataPage, NotFoundPage)
  context/      PortfolioContext and the portfolio reducer
  hooks/        useLocalStorage, usePortfolio
  services/     export, import and checking of imported files
  utils/        validation functions for the forms
  data/         samplePortfolio.json, emptyPortfolio.json
  theme/        colour palettes, fonts and the Material UI theme
  App.jsx
  main.jsx
docs/
  plan.md
  screenshots/
```

Pages are kept separate from small reusable components, and the storage code
is kept outside the components that only show the interface.

## 5. Data model

### Main object: portfolio

```json
{
  "version": 1,
  "profile": {
    "fullName": "Ana Popescu",
    "headline": "Computer Science student",
    "bio": "Third-year student interested in front-end development.",
    "email": "ana.popescu@example.com",
    "location": "Sibiu, Romania",
    "photoUrl": ""
  },
  "skills": [
    { "id": "s1", "name": "React", "level": "Intermediate" }
  ],
  "education": [
    {
      "id": "e1",
      "institution": "Lucian Blaga University of Sibiu",
      "field": "Computer Science",
      "startYear": 2024,
      "endYear": null,
      "description": ""
    }
  ],
  "projects": [
    {
      "id": "p1",
      "title": "Weather Dashboard",
      "description": "A responsive app that shows a 5-day forecast.",
      "technologies": ["React", "Material UI"],
      "liveUrl": "",
      "repoUrl": "https://github.com/example/weather"
    }
  ],
  "links": [
    { "id": "l1", "label": "GitHub", "url": "https://github.com/example" }
  ],
  "theme": {
    "palette": "indigo",
    "font": "sans"
  }
}
```

### Notes
- `id` is created automatically with `crypto.randomUUID()`. It is used as the
  React `key` in lists and to know which entry is edited or deleted.
- `version` describes the data format. It is checked when a JSON file is
  imported.
- `endYear` is empty (`null`) when the student is still studying there. The
  portfolio then shows "Present", for example "2024 – Present".
- `technologies` is a list of short texts written by the user.

### Relationships
One portfolio contains one profile, one theme and four lists: skills,
education, projects and links. The entries in the lists do not depend on
each other. Project technologies are free text and are not connected to the
skills list, to keep the model simple.

### Validation rules

| Field | Rule |
|-------|------|
| profile.fullName | Required, 2–60 characters |
| profile.headline | Optional, max 80 characters |
| profile.bio | Optional, max 500 characters |
| profile.email | Optional; if filled, it must be a valid email address |
| profile.photoUrl and all other URLs | Optional; if filled, must start with `http://` or `https://` |
| skills.name | Required, max 30 characters, no duplicates (case-insensitive) |
| skills.level | Beginner, Intermediate or Advanced |
| education.institution | Required, max 100 characters |
| education.field | Required, max 100 characters |
| education.startYear | Required, between 1990 and next year |
| education.endYear | Optional; if filled, it must be the same as or after startYear |
| education.description | Optional, max 300 characters |
| projects.title | Required, max 60 characters |
| projects.description | Required, max 300 characters |
| projects.technologies | Optional, max 10 items |
| links.label | Required, max 30 characters |
| links.url | Required, must start with `http://` or `https://` |
| theme.palette | One of the palettes defined in the theme options |
| theme.font | One of the fonts defined in the theme options |
| Imported file | `.json` file, smaller than 1 MB, valid JSON, version 1, with all the main fields of the correct type |

## 6. Data source

### Where the data comes from
- **Bundled JSON (read-only):** `src/data/samplePortfolio.json` contains an
  example portfolio and `src/data/emptyPortfolio.json` contains the empty
  structure. They are only used as a starting point and are never changed.
- **localStorage (user data):** the whole portfolio is saved in the browser
  under the key `spb-portfolio-v1` every time it changes. When the app
  starts, it loads the saved portfolio if there is one.
- **Export:** the portfolio is turned into formatted JSON and downloaded as a
  file called `portfolio-<name>.json`.
- **Import:** the selected file is read, parsed with `JSON.parse` and checked
  against the validation rules from section 5. Only a correct file replaces
  the current portfolio.
- **Public API:** none. The brief allows at most one, and this project does
  not need external data because all the content is written by the user.

### Loading, empty, success and error states

| State | When | What the user sees |
|-------|------|--------------------|
| Loading | While an imported file is being read and checked | A progress indicator; the import button is disabled |
| Empty | A list (skills, education, projects or links) has no entries | In the editor: a message such as "No projects yet" with an "Add project" button. In the portfolio: the empty section is hidden |
| Success | After export, import or reset | A short green message at the bottom of the screen that closes by itself |
| Error | The imported file is not JSON, is too large or has the wrong structure | A red message that explains the problem; the current portfolio is not changed |
| Error | The browser cannot save (localStorage full or not available) | A warning that changes cannot be saved and a suggestion to export a backup |

### Saving status
Saving happens automatically, so a success message after every change would
be annoying. Instead, the editor shows a small text: "All changes saved". If
saving fails, it changes to "Changes could not be saved".

### Replacing existing data
If the user already has a saved portfolio and chooses "Start with sample
data", "Start blank", "Reset" or imports a file, the app first asks for
confirmation: "Your current portfolio will be replaced. Continue?"

### Note about loading
Reading from localStorage and reading a small JSON file are almost
instant, so the loading state is mainly used during import.

## 7. Interface plan

### Wireframes
Early sketches made in draw.io before implementation.

![Home page](wireframes/home.png)
![Editor on desktop](wireframes/editor-desktop.png)
![Editor on mobile](wireframes/editor-mobile.png)
![Project dialog](wireframes/project-dialog.png)
![Portfolio preview](wireframes/preview.png)
![Import and export page](wireframes/data-page.png)

### Responsive layout decisions
- From 900 px (the Material UI `md` breakpoint) the editor has two columns:
  forms on the left and the live preview on the right.
- Below 900 px the editor has one column and an "Edit / Preview" switch.
- On small screens the editor tabs scroll horizontally and the navigation
  links move into a menu button.
- Project cards in the portfolio: 1 per row on phones, 2 on tablets and 3 on
  large screens (Material UI `Grid`).

### Planned Material UI components
`ThemeProvider`, `CssBaseline`, `AppBar`, `Toolbar`, `Menu`, `Container`,
`Grid`, `Stack`, `Card`, `Tabs`, `Tab`, `TextField`, `Select`, `MenuItem`,
`Chip`, `Button`, `IconButton`, `ToggleButtonGroup`, `Dialog`, `Snackbar`,
`Alert`, `CircularProgress`, `Avatar`, `Typography`, `Link`, `Divider`.

### Theme options
Four colour palettes. White text on each main colour has a contrast of at
least 4.5:1.

| Palette | Main colour |
|---------|-------------|
| Indigo  | #3949AB |
| Teal    | #00796B |
| Crimson | #C62828 |
| Purple  | #6A1B9A |

Three typography options, installed as `@fontsource` packages so they work
without loading fonts from an external website:
- Modern: Roboto
- Classic: Merriweather
- Rounded: Nunito

## 8. Accessibility plan

### Keyboard use
- Every action is a real button or link, so it can be reached with Tab and
  used with Enter or Space.
- The tab order follows the visual order of the page.
- The element in focus always has a visible outline.
- The editor tabs can be changed with the arrow keys (Material UI Tabs).
- Dialogs keep the focus inside while they are open, close with Esc and
  return the focus to the button that opened them.
- The main user journey (edit, preview, export, import) can be completed
  without a mouse.

### Labels
- Every form field has a visible label. Required fields are marked.
- Icon-only buttons have an `aria-label`, for example
  "Delete project Weather Dashboard" or "Edit education entry".
- The file import button has a clear text: "Choose JSON file".

### Headings
- Each page has one `h1`, then `h2` for its sections, without skipping
  levels.
- In the portfolio the student's name is the `h1` and the sections (About,
  Skills, Projects, Education) are `h2`.

### Colour contrast
- White text on each of the four theme colours has a contrast of at least
  4.5:1 (checked with the WebAIM Contrast Checker).
- Information is never shown only by colour. Errors always have a text
  message, not only a red border.

### Alternative text
- The profile photo uses `alt="Photo of {fullName}"`.
- When there is no photo, the initials avatar has the full name as its
  accessible label.
- Decorative icons are hidden from screen readers (`aria-hidden`).

### Validation feedback
- Error messages appear as text under the field (`helperText`) and are
  connected to the field, so screen readers read them.
- The Save button in a dialog does not close the dialog while there are
  errors; the focus moves to the first field with an error.
- Success and error messages after import, export and reset use Material UI `Alert`, which screen readers announce.

### Other
- The page language is set with `lang="en"` and every route has a meaningful page title.

## 9. Testing plan

The app will be tested manually in the browser. The Result column is
empty now and will be completed at the end of development.

### Important user journeys

| # | Journey | Expected result | Result |
|---|---------|-----------------|--------|
| J1 | Home → Start with sample data → Editor → change the name | The live preview shows the new name while typing | Done |
| J2 | Home → Start blank → add one skill, one education entry, one project and one link | Every entry appears in the preview after Save | Done |
| J3 | Edit a project in the dialog → Cancel | The project is not changed | Done |
| J4 | Delete a project → confirm | The project disappears from the list and the preview | Done |
| J5 | Appearance → choose another colour and font | The editor and the preview change immediately | Done |
| J6 | Refresh the page | All data and theme choices are still there | Done |
| J7 | Import & Export → Download JSON → import the same file in a private window | The same portfolio appears | Done |
| J8 | Reset the portfolio → confirm | The portfolio is replaced and a success message appears | Done |
| J9 | Open the Preview page | The full portfolio is shown; empty sections are hidden | Done |

### Edge cases

| # | Case | Expected result | Result |
|---|------|-----------------|--------|
| E1 | Save the profile with an empty name | Error: the name is required | Done |
| E2 | Email without "@" | Error: invalid email address | Done |
| E3 | Link or photo URL without `http://` or `https://` | Error: the URL must start with http:// or https:// | Done |
| E4 | End year before start year | Error under the end year field | Done |
| E5 | Add a skill that already exists ("react" when "React" exists) | Error: the skill already exists | Done |
| E6 | Very long texts (over the maximum length) | Error with the maximum number of characters | Done |
| E7 | Photo link that does not load | The initials are shown instead | Done |
| E8 | Import a file that is not JSON (e.g. a .txt or an image) | Error message; the portfolio is not changed | Done |
| E9 | Import broken JSON (missing bracket) | Error message; the portfolio is not changed | Done |
| E10 | Import JSON with the wrong structure or version | Error message; the portfolio is not changed | Done |
| E11 | Import a file larger than 1 MB | Error message about the size | Done |
| E12 | localStorage cleared from the browser | The app starts with the home page options, without errors | Done |
| E13 | Unknown URL, e.g. `/abc` | The not-found page with links back | Done |
| E14 | Empty lists | "No … yet" message with an Add button in the editor | Done |

### Accessibility and responsive checks

| # | Check | Expected result | Result |
|---|-------|-----------------|--------|
| A1 | Complete J2 and J7 using only the keyboard | Everything works; the focus is always visible | Done |
| A2 | Open and close a dialog with the keyboard | Focus stays inside; Esc closes it; focus returns to the button | Done |
| A3 | Screen width 375 px (phone) | One column, Edit / Preview switch, menu button | Done |
| A4 | Screen width 1440 px (desktop) | Two columns in the editor | Done |
| A5 | Lighthouse accessibility report in Chrome | No serious problems | Done |

### Logic that must be checked
- Every reducer action returns a new object and does not change the old
  state.
- The validation functions return the right error for each rule in section 5.
- The import check accepts a correct file and rejects wrong files with the
  right message.
- `npm run build` finishes without errors and the browser console shows no
  errors.

## 10. Task breakdown

The deadline is Sunday, 6 December 2026, 23:59. The plan was written on
Thursday, 3 December, so the development time is short: Friday and Saturday
for the code and Sunday as a buffer.

The order follows the dependencies between the parts of the app: the data
layer comes first because every page uses it, and the preview template is
built before the forms so I can see the result of each form immediately.

| Stage | Work | Planned date |
|-------|------|--------------|
| 0 | Project plan (this document) and wireframes | Thu 3 Dec |
| 1 | Setup: Vite project, Material UI, React Router, fonts, folder structure, remove the starter files | Fri 4 Dec |
| 2 | Data layer: sample and empty JSON, reducer, PortfolioContext, useLocalStorage, usePortfolio | Fri 4 Dec |
| 3 | Routes and layout: AppLayout, AppHeader, page skeletons, not-found page | Fri 4 Dec |
| 4 | Portfolio template: PortfolioPreview, ProfileAvatar, ProjectCard, Preview page | Fri 4 Dec |
| 5 | Editor: tabs, profile form, skills, links, education and projects with dialogs and validation | Fri 4 – Sat 5 Dec |
| 6 | Theme options: colour palettes, fonts, ThemePicker | Sat 5 Dec |
| 7 | Import and export page with loading, success and error states | Sat 5 Dec |
| 8 | Accessibility and responsive review (keyboard, screen sizes, Lighthouse) | Sat 5 Dec |
| 9 | Testing with the checklist from section 9, bug fixes, README, screenshots, final repository check | Sat 5 – Sun 6 Dec |

### If time runs out
- Sunday, 6 December is kept free as a buffer for problems and the final
  check. The project should be submitted before the evening.
- The optional features (reordering entries, dark mode) are only started if
  all nine stages are finished.
- If a stage takes longer than planned, I simplify the visual details first,
  not the required features (forms, validation, Context, live preview,
  import and export).

## 11. Changes during development

Decisions that differ from the plan above will be added here, each with the
date and a short reason. The original plan is not rewritten.

- **4 Dec 2026:** The portfolio reducer was kept exactly as planned (same
  actions and immutable updates), but the state is held by the
  `useLocalStorage` Hook instead of the `useReducer` Hook. The reducer
  function is called by a small `dispatch` function in `PortfolioProvider`.
  This way the portfolio is saved at the moment it changes, and the app can
  show "Changes could not be saved" without updating state inside an Effect,
  which the React Hooks lint rules warn against.
- **4 Dec 2026:** The context object is created in its own file
  (`portfolioContext.js`) and the provider component is in
  `PortfolioProvider.jsx`, so Vite's Fast Refresh keeps working.

- **4 Dec 2026:** The theme configuration (palettes, fonts and
  `createAppTheme`) was created together with the portfolio template in
  stages 3–4 instead of stage 6, because the preview needs the theme colours
  to look correct. The ThemePicker in the editor stays in stage 6.
  - **4 Dec 2026:** Added the `EntrySectionEditor` component. Education,
  projects and links work in the same way (list, Add button, dialog,
  validation, delete confirmation), so this logic is written once and reused
  with a different form component for each section.
- **4 Dec 2026:** Form values and data values are converted in
  `utils/formValues.js` (for example years are text in the form and numbers
  in the data, technologies are "React, CSS" in the form and a list in the
  data).
- **4 Dec 2026:** Profile errors are shown while typing, because the profile
  has no Save button (it updates the live preview immediately).
- **4 Dec 2026:** Skills are removed directly with the chip's delete button,
  without a confirmation dialog, because they are short and quick to add
  again.
- **4 Dec 2026:** The theme picker (stage 6) was built together with the
  editor, because it is one of the editor tabs.
  - **4 Dec 2026:** The imported file is checked before the confirmation
  dialog, so the user is not asked to replace their portfolio with a file
  that is wrong anyway.
- **4 Dec 2026:** The same structure check used for imported files is also
  used when the app starts, so broken data in localStorage does not crash the
  app; it starts as if there were no portfolio.
- **4 Dec 2026:** The Reset section offers two buttons (sample data or an
  empty portfolio), both with a confirmation dialog.

## 12. Completion evidence

### Screenshots

Desktop (1440 px):

![Home page on desktop](screenshots/home-desktop.png)
![Editor on desktop](screenshots/editor-desktop.png)
![Portfolio preview on desktop](screenshots/preview-desktop.png)
![Import and export page on desktop](screenshots/data-desktop.png)

Mobile (375 px):

![Home page on mobile](screenshots/home-mobile.png)
![Editor on mobile](screenshots/editor-mobile.png)
![Portfolio preview on mobile](screenshots/preview-mobile.png)
![Import and export page on mobile](screenshots/data-mobile.png)

Lighthouse accessibility report for the editor page:

![Lighthouse accessibility score](screenshots/lighthouse.png)

### Comparison between the plan and the final result

| Area | Plan | Final result |
|------|------|--------------|
| Routes | Home, Editor, Preview, Import & Export, not-found page | Implemented as planned |
| Must-have features | Profile, skills, education, projects, links, live preview, theme options, localStorage, JSON export and import | All implemented |
| Optional features | Reordering entries, dark mode | Not implemented, because the development time was short. The required features were finished and tested first, as decided in section 10 |
| Editor layout | Tabs, dialogs for entries, two columns on desktop, Edit / Preview switch on mobile | Implemented as in the wireframes |
| Shared state | Context with useReducer | Context with the planned reducer; the state is held by useLocalStorage (see section 11) |
| Components | List in section 4 | All planned components, plus EntrySectionEditor (see section 11) |
| Accessibility | Labels, keyboard use, headings, contrast, alternative text, validation feedback | Implemented and checked with the keyboard and Lighthouse |
| Testing | Manual checklist in section 9 | All checks completed (see the Result column) |

Overall, the final application follows the original plan. The main changes
were small structural decisions made during development, recorded in
section 11 with their reasons.

---

# Part 2 — Full-stack extension

> Added on 18 December 2026, before the full-stack implementation started.
> Part 1 above is the original frontend plan and stays unchanged. The
> full-stack version keeps the same topic (19, Student Portfolio Builder) and
> moves the user's data and business rules into a local Express API backed by
> PostgreSQL. Decisions that change during development will be appended at the
> end of Part 2, with the date and the reason.

## F1. Scope and user journey

### What stays from Part 1
- The same routes: Home, Editor, Preview, Import & Export and the not-found
  page.
- The same main user journey, editor tabs, dialogs, live preview, theme
  options and accessibility decisions.
- One carefully designed portfolio template.

### What changes
- The portfolio is stored in **PostgreSQL** and read and written through
  **`/api`** requests. localStorage is no longer used for portfolio data.
- React keeps only the state of forms that are not saved yet.
- Validation is done in the browser for quick feedback **and** on the server,
  where it is the final check.
- Every list (skills, education, projects, links) has an **explicit display
  order** that is saved in the database. Reordering was optional in Part 1;
  it is now required by the full-stack brief.

### Must-have features
- One local, single-user portfolio stored in PostgreSQL. No login.
- Create, read, update and delete the profile, skills, education entries,
  projects and links through `/api/portfolio/*`.
- Theme preferences (colour and font) stored in the database.
- Explicit display order for all lists, changed with **"Move up"** and
  **"Move down"** buttons next to each entry. A new order is saved in one
  database transaction.
- Search, sorting and pagination for projects, both in the API and in the
  editor.
- One aggregate endpoint that returns the whole portfolio for the preview.
- JSON export and import through the API. An imported file is fully
  validated before anything is written, and it is applied in one
  transaction.
- Reset to the sample portfolio or to an empty portfolio.
- Server validation of path parameters, query parameters and request bodies,
  with consistent JSON errors (400, 404, 409, 500) from one error middleware.
- Interface states: loading, empty, success, validation, conflict, not-found
  and server-error.
- Automated backend tests on a separate test database.
- PostgreSQL started with Docker Compose, Prisma migrations, a repeatable seed
  script and one command that starts the client and the server together.

### Optional features (only after the main journey works)
- Dark mode (already optional in Part 1).

### Deliberately left out
- **Several portfolios.** The app is for one student, so one portfolio is
  enough. More portfolios would need a new list page and longer URLs, which
  would go beyond the five routes and the main journey.
- **Drag-and-drop reordering.** The brief lists it as optional polish, and
  "Move up" / "Move down" buttons are simpler and work with the keyboard
  without an extra library.
- Authentication, roles, payments, real-time chat, cloud deployment,
  microservices, more than one database and external APIs (not needed and
  not allowed by the brief).
- Uploading images (same reason as in Part 1; the photo stays a link).

### Reordering
- Each entry in a list has "Move up" and "Move down" icon buttons with
  accessible labels, for example "Move Weather Dashboard up".
- "Move up" is disabled for the first entry and "Move down" for the last one.
- After a move, the whole new order of that list is sent to the API and saved
  in one transaction, so the positions are never left half-updated.

### Projects list: rearrange mode and search mode
Moving an entry up or down does not make sense on a filtered or paginated
list, so the Projects tab has two modes:
- **Rearrange mode** (no search, sort "My order"): all projects in display
  order, with the move buttons.
- **Search mode** (a search text or another sort is chosen): filtered, sorted
  and paginated results, without the move buttons, and a message explaining
  how to return to rearrange mode.

### Main user journey
1. The user opens the app. The Home page loads the portfolio from the API
   (loading state) and offers to continue editing, start with the sample
   portfolio or start with an empty one.
2. In the Editor, the user changes the profile; each change is saved through
   the API and the preview updates.
3. The user adds, edits, deletes and reorders skills, education entries,
   projects and links. Invalid data shows validation messages from the
   browser and, if needed, from the server.
4. The user searches and sorts projects and moves between pages of results.
5. The user chooses a colour and a font; the choice is saved in the
   database.
6. The user opens the Preview page, which loads the whole portfolio from one
   endpoint.
7. The user exports the portfolio as JSON and can import it later. A wrong
   file is rejected before any data is changed.
8. After closing the browser or restarting the server, the portfolio is still
   there, because it is stored in PostgreSQL.

   ## F2. Relational model

### Overview
The database has one profile and five tables that belong to it. Every child
table has a foreign key `profile_id` to `profiles.id` with
`ON DELETE CASCADE`, so deleting the profile (for example during a reset or
an import) removes all its data in one step.

```mermaid
erDiagram
  profiles ||--|| theme_preferences : "has one"
  profiles ||--o{ skills : "has many"
  profiles ||--o{ education_entries : "has many"
  profiles ||--o{ portfolio_projects : "has many"
  profiles ||--o{ portfolio_links : "has many"

  profiles {
    int id PK
    varchar full_name
    varchar headline
    varchar bio
    varchar email
    varchar location
    varchar photo_url
    timestamp created_at
    timestamp updated_at
  }
  theme_preferences {
    int id PK
    int profile_id FK "unique"
    enum palette
    enum font
    timestamp created_at
    timestamp updated_at
  }
  skills {
    int id PK
    int profile_id FK
    varchar name
    enum level
    int position
    timestamp created_at
    timestamp updated_at
  }
  education_entries {
    int id PK
    int profile_id FK
    varchar institution
    varchar field
    int start_year
    int end_year "nullable"
    varchar description
    int position
    timestamp created_at
    timestamp updated_at
  }
  portfolio_projects {
    int id PK
    int profile_id FK
    varchar title
    varchar description
    text_array technologies
    varchar live_url
    varchar repo_url
    int position
    timestamp created_at
    timestamp updated_at
  }
  portfolio_links {
    int id PK
    int profile_id FK
    varchar label
    varchar url
    int position
    timestamp created_at
    timestamp updated_at
  }
```

### Tables and fields

**profiles** — the student's details (one row in this single-user app)

| Column | Type | Rules |
|--------|------|-------|
| id | integer | primary key, generated automatically |
| full_name | varchar(60) | not null; the API requires 2–60 characters |
| headline | varchar(80) | not null, default empty |
| bio | varchar(500) | not null, default empty |
| email | varchar(255) | not null, default empty; valid email if filled |
| location | varchar(100) | not null, default empty |
| photo_url | varchar(500) | not null, default empty; http/https URL if filled |
| created_at, updated_at | timestamp | set automatically |

**theme_preferences** — colour and font (one row per profile)

| Column | Type | Rules |
|--------|------|-------|
| id | integer | primary key |
| profile_id | integer | foreign key to profiles, **unique** (one-to-one), cascade on delete |
| palette | enum `Palette` | `indigo`, `teal`, `crimson`, `purple`; default `indigo` |
| font | enum `FontStyle` | `sans`, `serif`, `rounded`; default `sans` |
| created_at, updated_at | timestamp | set automatically |

**skills**

| Column | Type | Rules |
|--------|------|-------|
| id | integer | primary key |
| profile_id | integer | foreign key to profiles, cascade on delete |
| name | varchar(30) | not null; **unique per profile** |
| level | enum `SkillLevel` | `Beginner`, `Intermediate`, `Advanced` |
| position | integer | not null, display order starting at 0 |
| created_at, updated_at | timestamp | set automatically |

**education_entries**

| Column | Type | Rules |
|--------|------|-------|
| id | integer | primary key |
| profile_id | integer | foreign key to profiles, cascade on delete |
| institution | varchar(100) | not null |
| field | varchar(100) | not null |
| start_year | integer | not null; **check:** between 1990 and 2100 |
| end_year | integer | nullable (null = still studying); **check:** null or ≥ start_year |
| description | varchar(300) | not null, default empty |
| position | integer | not null, display order |
| created_at, updated_at | timestamp | set automatically |

**portfolio_projects**

| Column | Type | Rules |
|--------|------|-------|
| id | integer | primary key |
| profile_id | integer | foreign key to profiles, cascade on delete |
| title | varchar(60) | not null |
| description | varchar(300) | not null |
| technologies | text[] | list of short texts, default empty list; the API allows at most 10 |
| live_url | varchar(500) | not null, default empty; http/https URL if filled |
| repo_url | varchar(500) | not null, default empty; http/https URL if filled |
| position | integer | not null, display order |
| created_at, updated_at | timestamp | set automatically |

**portfolio_links**

| Column | Type | Rules |
|--------|------|-------|
| id | integer | primary key |
| profile_id | integer | foreign key to profiles, cascade on delete |
| label | varchar(30) | not null |
| url | varchar(500) | not null; http/https URL |
| position | integer | not null, display order |
| created_at, updated_at | timestamp | set automatically |

### Indexes
- `(profile_id, position)` on skills, education_entries, portfolio_projects
  and portfolio_links — every list is read in display order.
- `(profile_id, created_at)` and `(profile_id, title)` on
  portfolio_projects — used by the "newest" and "title" sorting options.
- The unique constraints on `theme_preferences.profile_id` and
  `skills (profile_id, name)` also create indexes.

### Constraints and where they are checked
- **Primary and foreign keys** protect the relationships; a child row cannot
  point to a profile that does not exist.
- **Unique skill name per profile** — a duplicate returns **409 Conflict**.
  The server also checks names without case differences ("react" and
  "React") before saving, and returns 409 as well.
- **Enums** for palette, font and skill level — the database accepts only
  the listed values.
- **Check constraints** for education years. Prisma cannot write check
  constraints in the schema, so they are added to the SQL of the migration
  by hand, after reviewing the generated SQL.
- **Lengths** (varchar limits) match the validation rules from Part 1,
  section 5.

### Naming
Tables and columns use `snake_case` in SQL (`full_name`, `profile_id`). The
Prisma models, the API and the React code use `camelCase` (`fullName`,
`profileId`), the same names as in Part 1. Prisma connects them with `@map`
and `@@map`.

### Display order
`position` starts at 0 in every list. A new entry gets the next position at
the end of its list. When the user moves an entry up or down, the client
sends the complete new order of that list, and the server rewrites all
positions in **one transaction**. There is no unique constraint on
`position`, because during the transaction two rows can briefly have the same
position; the index on `(profile_id, position)` keeps sorting fast, and the
transaction keeps the whole order consistent.

## F3. API contract

All endpoints are under `/api`. The client calls them with relative URLs;
during development Vite forwards `/api` requests to Express
(`http://localhost:3000`).

### Response format
- Success: `{ "data": ... }`
- Paginated list: `{ "data": [...], "page": 1, "pageSize": 10, "total": 23 }`
- Error: `{ "message": "...", "details": { "field": "problem" } }` —
  `details` is only included for validation errors, so the form can show
  each message under its field.

### Common errors
| Status | When |
|--------|------|
| 400 | Invalid path parameter (for example an id that is not a positive integer), invalid query parameter or invalid request body |
| 404 | The row does not exist, there is no portfolio yet, or the API route does not exist |
| 409 | A unique value already exists (a skill with the same name) |
| 413 | The request body is larger than 1 MB (import) |
| 500 | Unexpected server or database error; the message does not reveal internal details |

### Whole portfolio
| Method | Path | Input | Success | Errors |
|--------|------|-------|---------|--------|
| GET | `/api/health` | — | 200, `{ data: { status: "ok" } }` after checking the database connection | 500 |
| GET | `/api/portfolio` | — | 200, the whole portfolio (profile, theme and the four lists in display order) | 404 if there is no portfolio yet |
| POST | `/api/portfolio/reset` | `{ "mode": "sample" \| "empty" }` | 201, the new whole portfolio | 400 |
| GET | `/api/portfolio/export` | — | 200, a JSON file (`portfolio-<name>.json`) in the Part 1 format, version 1, without database ids | 404 |
| POST | `/api/portfolio/import` | a portfolio JSON object, version 1 | 200, the new whole portfolio | 400 (with details), 413 |

### Profile and theme
| Method | Path | Input | Success | Errors |
|--------|------|-------|---------|--------|
| PUT | `/api/portfolio/profile` | `fullName`, `headline`, `bio`, `email`, `location`, `photoUrl` | 200, the profile | 400, 404 |
| PUT | `/api/portfolio/theme` | `palette`, `font` | 200, the theme | 400, 404 |

### List sections
`{section}` is one of `skills`, `education`, `projects`, `links`. All four
sections have the same endpoints.

| Method | Path | Input | Success | Errors |
|--------|------|-------|---------|--------|
| GET | `/api/portfolio/{section}` | projects only: query parameters below | 200, the list in display order (projects: paginated) | 400, 404 |
| GET | `/api/portfolio/{section}/:id` | — | 200, one entry | 400, 404 |
| POST | `/api/portfolio/{section}` | the fields of one entry | 201, the new entry (added at the end of the list), `Location` header | 400, 404, 409 |
| PATCH | `/api/portfolio/{section}/:id` | one or more fields of the entry | 200, the updated entry | 400, 404, 409 |
| DELETE | `/api/portfolio/{section}/:id` | — | 204, no body | 400, 404 |
| PUT | `/api/portfolio/{section}/order` | `{ "ids": [3, 1, 2] }` — every id of the list exactly once | 200, the list in the new order | 400, 404 |

Fields of one entry:
- **skills:** `name`, `level`
- **education:** `institution`, `field`, `startYear`, `endYear` (or `null`),
  `description`
- **projects:** `title`, `description`, `technologies` (list of texts),
  `liveUrl`, `repoUrl`
- **links:** `label`, `url`

### Projects: search, filter, sort and pagination
`GET /api/portfolio/projects` accepts these query parameters. Only these
values are accepted; anything else returns 400.

| Parameter | Values | Default |
|-----------|--------|---------|
| `search` | text up to 100 characters; matches title or description, ignoring case | none |
| `technology` | text up to 30 characters; projects that use this technology | none |
| `sort` | `position`, `title`, `newest` | `position` |
| `page` | integer ≥ 1 | 1 |
| `pageSize` | integer from 1 to 50 | 10 |

### Examples

Create a skill:

```http
POST /api/portfolio/skills
Content-Type: application/json

{ "name": "React", "level": "Intermediate" }
```

```json
{
  "data": { "id": 7, "name": "React", "level": "Intermediate", "position": 5 }
}
```

Validation error (400):

```json
{
  "message": "Validation failed",
  "details": { "name": "Skill name is required" }
}
```

Duplicate skill (409):

```json
{ "message": "A skill with this name already exists" }
```

Search projects:

```http
GET /api/portfolio/projects?search=weather&sort=title&page=1&pageSize=10
```

```json
{
  "data": [
    {
      "id": 2,
      "title": "Weather Dashboard",
      "description": "A responsive app that shows a five-day forecast.",
      "technologies": ["React", "Material UI"],
      "liveUrl": "",
      "repoUrl": "https://github.com/example/weather-dashboard",
      "position": 0
    }
  ],
  "page": 1,
  "pageSize": 10,
  "total": 1
}
```

### Transactions
These actions change several rows and run in one transaction, so they either
complete fully or change nothing:
- `PUT /api/portfolio/{section}/order` — rewrites every position of the list.
- `POST /api/portfolio/import` — deletes the current portfolio and creates
  the imported one.
- `POST /api/portfolio/reset` — deletes the current portfolio and creates the
  sample or empty one.
- `POST /api/portfolio/{section}` — reads the last position and inserts the
  new entry after it.

### Notes
- After a delete, the remaining positions can have gaps (0, 1, 3). This does
  not change the display order, and the next reorder rewrites them as
  0, 1, 2.
- The export format is the same as in Part 1 (version 1), so files exported
  by the frontend-only version can still be imported.

  ## F4. Validation

Validation happens in several layers. The browser gives quick feedback, but
the server is the authoritative check, because a request can be sent without
the React app (for example with curl).

| Layer | Where | What is checked |
|-------|-------|-----------------|
| 1. Browser | `client/src/utils/validation.js` (from Part 1) | All form rules from Part 1, section 5, before a request is sent; the focus moves to the first field with an error |
| 2. Path parameters | Express, before any database call | `:id` must be a positive integer; `{section}` must be one of the four lists |
| 3. Query parameters | Express, before any database call | Projects list: only the values from section F3 (`search`, `technology`, `sort`, `page`, `pageSize`) |
| 4. Request body | Express, with **Zod** schemas | Types, required fields, lengths, email and URL formats, year ranges, enum values; unknown fields are ignored |
| 5. Business rules | Server services | Skill names unique per profile without case differences; the reorder list contains every id of the section exactly once; the portfolio exists |
| 6. Database | PostgreSQL | Primary and foreign keys, unique constraints, enums, varchar lengths and check constraints from section F2 |

### Rules
The field rules are the same as in Part 1, section 5 (for example full name
2–60 characters, URLs starting with `http://` or `https://`, end year empty
or not before the start year, at most 10 technologies per project). Strings
are trimmed before they are checked and saved.

### Validation response
A failed body or query check returns **400** with the problem of every field
in `details`, using the same field names as the form:

`{ "message": "Validation failed", "details": { "url": "The URL must start with http:// or https://" } }`

The client shows each message under its field, in the same way as its own
validation messages.

### Import validation
An imported portfolio is validated completely **before** any write:
1. The client checks the file extension and size (at most 1 MB) and that it
   is valid JSON, to give quick feedback.
2. The server limits the request body to 1 MB (larger requests return 413).
3. A Zod schema checks the whole file: `version` must be 1, every section
   must exist and every entry must follow the field rules. Error details
   show the exact place, for example `skills.2.level`.
4. The server also rejects duplicate skill names inside the file.
5. Only a fully valid file is written, in one transaction.

Files exported by the Part 1 version contain text ids such as
`"sample-skill-1"`; these ids are ignored, because the database creates new
ones.

## F5. Failure cases

All errors go through one centralized error middleware in Express, which
turns them into the JSON format from section F3. Unexpected errors are
logged on the server; the response does not show internal details.

| Case | Status | Message (example) | What the user sees |
|------|--------|-------------------|--------------------|
| No portfolio yet | 404 on `GET /api/portfolio` | "No portfolio yet" | Not shown as an error: the Home page offers "Start with sample data" and "Start blank" |
| Invalid form data | 400 | "Validation failed" + details | Messages under the fields; the dialog stays open |
| Invalid id, section or query parameter | 400 | "Invalid id" | An error alert (this should not happen through the interface) |
| Request body is not valid JSON | 400 | "The request body is not valid JSON" | An error alert |
| Entry does not exist (for example deleted in another tab) | 404 | "Skill not found" | An alert "This entry no longer exists"; the list is reloaded |
| Unknown API route | 404 | "Route not found" | Not reachable through the interface |
| Duplicate skill | 409 | "A skill with this name already exists" | The message under the skill field |
| Reorder list does not match the section | 400 | "The order must contain every entry exactly once" | An alert; the list is reloaded from the server |
| Imported file is invalid | 400 | "The file is not a valid portfolio" + details | A red alert listing the problems; the current portfolio is not changed |
| Imported file is too large | 413 | "The file is larger than 1 MB" | A red alert; nothing is changed |
| A write inside a transaction fails | 400, 409 or 500 | depends on the cause | The whole transaction is rolled back, so the data stays as before |
| Database not available or unexpected error | 500 | "Internal server error" | "Something went wrong on the server. Please try again." with a Retry button; the data already on screen stays visible |
| Server not running (network error) | — | — | "Cannot reach the server. Check that it is running." with a Retry button |

### Database errors in the middleware
- Prisma error `P2002` (unique constraint) → **409**
- Prisma error `P2025` (row not found during update or delete) → **404**
- A check constraint failure → **400**
- Any other error → **500**

## F6. Interface and accessibility

The routes, layout, editor tabs, dialogs, portfolio template, theme options
and accessibility decisions from Part 1 stay the same. This section lists
what changes because the data now comes from the API.

### Request layer
All `fetch` calls are in `client/src/api/`, not inside components. One shared
function sends JSON, reads the response and, when the status is not 2xx,
throws an `ApiError` with the status code, the message and the field
`details`. Network failures become an `ApiError` with the message "Cannot
reach the server".

### Shared state
`PortfolioProvider` no longer uses localStorage. When the app starts it loads
the whole portfolio from `GET /api/portfolio` and keeps a copy in React
state, together with a loading status. After every successful save it
replaces the changed part with the data returned by the server, so the screen
always shows what is stored in the database. React keeps only the forms that
are not saved yet.

### Custom Hooks
- `usePortfolio()` — reads the portfolio, its loading status and the save
  functions from the context (kept from Part 1).
- `useProjectSearch(filters)` — loads one page of project search results.
  It waits until the user stops typing (debounce, as in the course example)
  and cancels an older request with `AbortController` when the filters
  change.
- `useLocalStorage` is removed, because portfolio data is no longer stored
  in the browser.

### Changes per screen
- **Home:** shows a loading indicator while the portfolio loads. If there is
  no portfolio (404), it offers "Start with sample data" and "Start blank".
  If the server cannot be reached, it shows an error with a Retry button.
- **Profile tab:** the form keeps a draft. The live preview shows the draft
  while typing. A message "You have unsaved changes" appears with **Save**
  and **Discard** buttons. Save sends one `PUT` request; server errors appear
  under the fields.
- **Skills tab:** skills are shown as a list (name, level, move up, move
  down, delete) instead of chips, because the move buttons need space. The
  preview still shows them as chips.
- **Education, Projects and Links tabs:** each entry gets "Move up" and
  "Move down" buttons. Saving in a dialog sends `POST` or `PATCH`; while the
  request is pending the Save button shows "Saving…" and is disabled. Server
  validation errors appear under the fields and the dialog stays open.
- **Projects tab:** a search field, a technology filter, a sort menu and
  pagination. With no search and the sort "My order", the tab is in
  rearrange mode; otherwise it shows paginated search results without move
  buttons and the message "Clear the search and choose 'My order' to
  rearrange your projects".
- **Appearance tab:** a click on a colour or font saves it immediately with
  one `PUT` request.
- **Preview page:** loads the whole portfolio (loading state) and shows it
  with the same template.
- **Import & Export page:** export downloads the file from the API; import
  sends the file to the API after the client checks; reset calls the reset
  endpoint. Each action shows a loading state and a success or error message.

### Interface states

| State | Where | What the user sees |
|-------|-------|--------------------|
| Loading | First load, Preview page, project search | A progress indicator with the text "Loading portfolio…" |
| Saving | Every save, delete, move, import or reset | The button shows "Saving…" and is disabled |
| Empty | No portfolio; empty lists; no search results | Start options on Home; "No … yet" messages; "No projects match your search" |
| Success | Import, export, reset, delete | A short green message that closes by itself |
| Validation (400) | Forms and import | Messages under the fields, or a list of problems for an import |
| Conflict (409) | Duplicate skill | The message under the skill name field |
| Not found (404) | An entry that no longer exists | An alert "This entry no longer exists"; the list is reloaded |
| Server error (500) / no connection | Any request | A clear message with a Retry button; the data already on screen stays |

### Accessibility additions
- Move buttons have labels such as "Move Weather Dashboard up"; the first
  "Move up" and the last "Move down" are disabled.
- After a move, the focus stays on the moved entry's button, so keyboard
  users can move it again.
- Loading and saving messages use `role="status"`; error messages use
  Material UI `Alert`, so screen readers announce them.
- The search field, the filter and the sort menu have visible labels; the
  pagination buttons have accessible names ("Go to page 2").

  ## F7. Project structure and setup

### Repository structure
The repository becomes an npm workspace with two applications. The React app
from Part 1 moves into `client/`.

```
student-portfolio-builder/
  package.json          root workspace: one install, one dev command, tests, build
  package-lock.json     one lock file for the whole workspace
  compose.yaml          PostgreSQL 19 in Docker
  docker/
    init-test-db.sql    creates the separate test database
  README.md
  docs/
    plan.md
    wireframes/
    screenshots/
  client/               Vite + React application
    package.json
    vite.config.js      proxy for /api to the Express server
    src/
      api/              request layer (fetch functions)
      components/
      context/
      hooks/
      pages/
      theme/
      utils/
  server/               Express API
    package.json
    .env.example
    prisma.config.ts    Prisma CLI configuration
    prisma/
      schema.prisma
      migrations/       committed migration folders
      seed.ts           repeatable seed script
      sample-portfolio.json
    src/
      app.ts            creates the Express app (used by the server and tests)
      server.ts         starts the app and closes the database on shutdown
      lib/prisma.ts     the only Prisma client
      routes/           thin route handlers
      validation/       Zod schemas and parameter parsers
      services/         business rules and Prisma queries
      middleware/       not-found and centralized error handlers
      errors.ts         HttpError class
    tests/              Vitest + Supertest API tests
```

### Responsibilities on the server
- **Routes** read the request, call validation and a service, and send the
  response. They contain no database code.
- **Validation** turns path, query and body values into checked values or
  throws a 400 error with details.
- **Services** contain the business rules (duplicate skills, reordering,
  import) and the Prisma queries, including transactions.
- **Middleware** turns every error into the JSON format from section F3.
- `app.ts` and `server.ts` are separate so the tests can send requests to the
  app with Supertest without starting a real server.

### Development databases
The Docker container runs one PostgreSQL server with two databases:
- `portfolio_dev` — used while developing; filled by the seed script.
- `portfolio_test` — used only by the automated tests and emptied before
  every test.

The connection URLs are in `server/.env` and `server/.env.test`, which are
not committed. `server/.env.example` shows the variable names with safe
placeholder values.

### Setup sequence (documented in the README)
1. `docker compose up -d` — start PostgreSQL.
2. `npm install` — install the root, client and server dependencies.
3. Copy `server/.env.example` to `server/.env` (and `.env.test`) and check
   `DATABASE_URL`.
4. `npm run db:migrate` — apply the committed migrations with
   `prisma migrate deploy`.
5. `npm run db:seed` — create the sample portfolio and check that it appears.
6. `npm run dev` — start the client and the server together (`concurrently`).

The README also explains how to stop the services, reset the development
data safely, run the tests and create a production build.

### Commit messages
Every commit message starts with the part of the project it changes:
`client:`, `api:`, `db:`, `migration:`, `test:` or `docs:`, for example
`api: Add skills CRUD routes`.

## F8. Task and testing plan

### Order of work
The order follows the dependencies: the database comes before the API, the
API before the tests that use it, and the client is connected last, when the
endpoints it needs exist.

| Stage | Work |
|-------|------|
| 1 | Move the React app into `client/`, create the root workspace, `compose.yaml` and a minimal Express server with `/api/health` |
| 2 | Prisma setup, schema, first migration (with the check constraints), seed script |
| 3 | API core: app/server split, HttpError, error and not-found middleware, validation helpers, `GET /api/portfolio`, profile, theme, reset |
| 4 | API sections: CRUD for skills, education, projects and links, reorder transaction, project search and pagination |
| 5 | API import and export |
| 6 | Backend tests on the test database |
| 7 | Client: Vite proxy, request layer, PortfolioProvider loading from the API, Home and Preview states |
| 8 | Client editor: profile Save / Discard, lists with move buttons, dialogs with server errors, theme saving |
| 9 | Client: project search mode, Import & Export page through the API |
| 10 | Review (accessibility, states, lint, build), README, screenshots, fresh clone check |

If time runs short, dark mode stays out, and visual details are simplified
before any required feature.

### Automated backend tests (Vitest + Supertest)
The tests run against `portfolio_test`. Before every test the tables are
emptied and the needed data is created, so the tests do not depend on each
other or on earlier runs.

| # | Test | Expected result |
|---|------|-----------------|
| T1 | Project CRUD journey: create → read → update → delete → read again | 201, 200, 200, 204, then 404 |
| T2 | Create a skill without a name; use the id `abc` | 400 with details; 400 "Invalid id" |
| T3 | Read, update and delete a project with an id that does not exist | 404 |
| T4 | Add a skill with a name that exists, also with different letter case | 409 |
| T5 | Projects search and pagination: 12 projects, `page=2&pageSize=5`, then a search text | 5 results with `total` 12; only matching projects |
| T6 | Reorder: a valid order; then an order with a missing id | New positions saved; 400 and the old order unchanged |
| T7 | Import: an invalid file; then a valid file | 400 and the old portfolio unchanged; 200 and the portfolio replaced |
| T8 | `GET /api/portfolio` with an empty database; an unknown `/api` route | 404; 404 "Route not found" |

### Manual end-to-end checks
The checks from Part 1 (section 9) are repeated with the full stack, plus:

| # | Check | Expected result |
|---|-------|-----------------|
| M1 | Restart the server and the browser | The portfolio is still there (stored in PostgreSQL) |
| M2 | Stop the server and use the app | "Cannot reach the server" with a Retry button; no crash |
| M3 | Delete an entry in a second tab, then edit it in the first | "This entry no longer exists"; the list is reloaded |
| M4 | Projects tab: search, filter, sort and change page | Correct results; no move buttons in search mode |
| M5 | Move entries up and down, then reload | The new order is kept |
| M6 | Profile: change fields, then Discard; change again, then Save | Discard restores the saved values; Save keeps the new ones |
| M7 | Fresh clone on a clean folder, following the README | The app, the database, the seed and the tests work |

## F9. Completion evidence

### Screenshots (full-stack version)

![Home page](screenshots/full-stack/home-desktop.png)
![Editor with unsaved profile changes](screenshots/full-stack/editor-profile-unsaved.png)
![Projects tab in search mode](screenshots/full-stack/editor-projects-search.png)
![Editor on mobile](screenshots/full-stack/editor-mobile.png)
![Portfolio preview](screenshots/full-stack/preview-desktop.png)
![Portfolio preview on mobile](screenshots/full-stack/preview-mobile.png)
![Import with a list of problems](screenshots/full-stack/data-import-error.png)
![Lighthouse accessibility score for the editor](screenshots/full-stack/lighthouse-editor.png)
![Database tables and relations in Prisma Studio](screenshots/full-stack/database-diagram.png)
![Automated API tests](screenshots/full-stack/tests.png)

### Test results

**Automated tests (T1–T8):** all API tests pass with `npm test` (see the
screenshot above). They cover the project CRUD journey, 400, 404 and 409
responses, search and pagination, the reorder transaction and import and
export.

**Manual end-to-end checks:**

| # | Check | Result |
|---|-------|--------|
| M1 | Restart the server and the browser; the portfolio is still there | ✅ |
| M2 | Stop the database; the app shows an error with Retry and recovers | ✅ |
| M3 | Delete an entry in a second tab, then edit it in the first | ✅ |
| M4 | Projects search, filter, sort and pagination | ✅ |
| M5 | Move entries up and down, then reload | ✅ |
| M6 | Profile Discard and Save | ✅ |
| M7 | Fresh clone following the README | ✅ |

The keyboard, screen size and Lighthouse checks from Part 1 were repeated on
the full-stack version.

### Comparison between Part 2 of the plan and the final result

| Area | Plan | Final result |
|------|------|--------------|
| Routes and main journey | Same as Part 1 | Kept |
| Database | Six tables with keys, constraints, indexes, timestamps and check constraints | Implemented as planned (section F2) |
| API | Endpoints from section F3 | All implemented, plus `GET /api/health` |
| Validation | Browser, path, query, body, business rules and database | Implemented with Zod and the database constraints |
| Transactions | Reorder, import, reset, create | Implemented |
| Reordering | Move up / move down buttons | Implemented for all four lists, with focus kept on the moved entry |
| Projects search | Search, filter, sort, pagination | Implemented in the API and in the editor |
| Interface states | Loading, empty, success, validation, conflict, not found, server error | Implemented |
| Tests | T1–T8 automated, M1–M7 manual | All passed |
| Optional features | Dark mode | Not implemented; the required journey was finished first |

The main differences from the plan are recorded in section F10 with their
reasons.

### Development days
- 18 Dec 2026: full-stack plan (Part 2)
- 19 Dec 2026: stages 1–4 (restructuring, database, API core, list sections)
- 20 Dec 2026: stages 5–9 (import and export, tests, client integration)
- 20 Dec 2026: stage 10 (review, README, evidence)

## F10. Changes during development

Decisions that differ from Part 2 of the plan will be recorded here with the
date and the reason.

- **19 Dec 2026:** The seed script calls the same `resetPortfolio('sample')`
  service as the reset endpoint, so both always create the same sample data.

- **19 Dec 2026:** Added `server/requests.http` (REST Client extension for
  VS Code) with example requests for every endpoint, used for manual API
  checks during development.

- **19 Dec 2026:** Added `server/tsconfig.json` so the editor understands
  Node.js types; the code is still run by tsx without type checking.

- **19 Dec 2026:** A PATCH request is validated by merging the sent fields
  with the existing entry and checking the complete result with the same
  schema as POST. This way rules that compare two fields (end year and start
  year) are also checked when only one of them changes.

- **19 Dec 2026:** The four list sections share one generic service. A small
  configuration (`sectionConfig.ts`) gives each section its Prisma model,
  validation schema and selected fields.

- **19 Dec 2026:** The `technology` filter matches a technology exactly as it
  is written in the project (for example "React"), because PostgreSQL arrays
  are compared exactly. The `search` text ignores letter case.

  - **20 Dec 2026:** An imported file may have an empty full name, so a
  portfolio exported right after "Start blank" can be imported again. A
  filled name must still have 2–60 characters.

- **20 Dec 2026:** The import reuses the same Zod schemas as the forms for
  every entry, and also rejects skill names that appear twice in the file.
  Each list is limited to 100 entries.

  - **20 Dec 2026:** The test database URL is stored as `TEST_DATABASE_URL` in
  `server/.env` instead of a separate `.env.test` file. The Vitest
  configuration uses it as `DATABASE_URL` during the tests and refuses to
  start if it is missing or equal to the development URL, so the tests can
  never empty the development database.

- **20 Dec 2026:** Before the tests, a global setup applies the committed
  migrations to the test database with `prisma migrate deploy`. Test files
  run one after another (`fileParallelism: false`) because they share one
  database.

  - **20 Dec 2026:** `PortfolioProvider` uses the `useReducer` Hook again (as
  planned in Part 1), because the state no longer has to be stored in
  localStorage. The reducer is only called after the server has saved a
  change, with the data returned by the server. Two actions were added:
  `LOAD_PORTFOLIO` and `SET_SECTION` (used after reordering).

- **20 Dec 2026:** `useLocalStorage` was removed, because the portfolio is now
  loaded from and saved to the API.

- **20 Dec 2026:** The request layer treats a 5xx response without JSON as
  "Cannot reach the server", because the Express API always answers with
  JSON and such responses come from the Vite proxy when the API is stopped.

  - **20 Dec 2026:** The profile draft is kept in `EditorPage` and passed to
  `ProfileEditor` and to the live preview, so the preview shows unsaved
  changes while typing. The Profile tab label shows "(unsaved)" while there is
  a draft. The Save button is disabled while the form has validation errors.

- **20 Dec 2026:** Added `refresh()` to `PortfolioProvider`: it reloads the
  portfolio without showing the loading screen, used when the server answers
  404 for an entry that was deleted in another tab.

- **20 Dec 2026:** Reordering is shared by all lists through the custom Hook
  `useReorder`, which also moves the focus back to the moved entry's button.

- **20 Dec 2026:** Unsaved profile changes are lost if the user leaves the
  editor page; this is listed as a known limitation.

  - **20 Dec 2026:** The project search keeps the previous results on screen
  while new results load, so open dialogs are not closed and the list does
  not flicker while typing. Projects can still be edited and deleted from the
  search results; the search runs again after every change.

- **20 Dec 2026:** The technology filter offers only the technologies that
  exist in the user's projects. The page size in the editor is 5 projects.

- **20 Dec 2026:** On import, the browser checks the extension, size and JSON
  syntax before the confirmation dialog; the complete structure is checked by
  the server after the confirmation. An invalid file is rejected before any
  write, and the problems are listed with their place in the file. (In Part 1
  the whole check happened in the browser before the confirmation.)

- **20 Dec 2026:** Removed `client/src/data` and `client/src/services`: the
  sample data now comes from the server and the request functions are in
  `client/src/api`.

  - **20 Dec 2026:** Lighthouse showed that the profile headline in the preview
  was rendered as an `<h6>` (the default element of the Material UI
  `subtitle1` variant), which broke the heading order. It is now a paragraph
  (`component="p"`) with the same look.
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


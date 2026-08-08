# MUI Test

A small React single-page app used to experiment with combining [Material UI](https://mui.com) components and [Tailwind CSS](https://tailwindcss.com) utilities in the same codebase. It renders a dark-themed app shell — header, sidebar navigation, content area, and footer — where the sidebar switches between three placeholder pages entirely in local state (no router).

## Tech stack

- **React 19** with `StrictMode`
- **Vite 8** for dev server and builds (`@vitejs/plugin-react`)
- **Material UI 9** (`@mui/material`, `@mui/icons-material`) with Emotion styling
- **Tailwind CSS 4** via the `@tailwindcss/vite` plugin
- **ESLint 10** (flat config) with the React Hooks and React Refresh plugins

## Features

- Dark theme applied globally through MUI's `ThemeProvider` and `createTheme({ palette: { mode: "dark" } })`
- Sidebar navigation with filled/outlined MUI icon swapping for the active item
- Client-side page switching driven by a single `useState` index in `App.jsx`
- Layout built with Tailwind utility classes (flex column shell, full-height screen)
- MUI `Button` components in the header for Login / Signup actions

## Prerequisites

- **Node.js** `^20.19.0` or `>=22.12.0` (required by Vite 8)
- **npm** (a `package-lock.json` is checked in)

## Installation

```bash
git clone <repository-url>
cd mui-test
npm install
```

## Usage

Start the dev server with hot module replacement:

```bash
npm run dev
```

Vite prints a local URL (by default http://localhost:5173).

Other available scripts:

```bash
npm run build     # Production build into dist/
npm run preview   # Serve the built dist/ locally
npm run lint      # Run ESLint across the project
```

## Project structure

```
├── index.html                  # HTML entry point (sets base bg/text classes)
├── vite.config.js              # Vite config: React + Tailwind plugins
├── eslint.config.js            # Flat ESLint config
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # Root render, MUI dark ThemeProvider
    ├── App.jsx                 # App shell + page switching state
    ├── index.css               # @import "tailwindcss"
    ├── components/
    │   ├── Header.jsx          # Title bar with MUI Buttons
    │   ├── Footer.jsx          # Copyright footer
    │   └── Sidebar/
    │       ├── Sidebar.jsx     # Nav items and their icons
    │       ├── SidebarLink.jsx # Single nav link, active-state styling
    │       └── index.js
    └── pages/
        ├── RecentsPage.jsx
        ├── FavoritesPage.jsx
        ├── NearbyPage.jsx
        └── index.js
```

## Adding a page

1. Create a component in `src/pages/` (e.g. `SettingsPage.jsx`) and re-export it from `src/pages/index.js`.
2. Add it to the `pages` array in [App.jsx](src/App.jsx) — its array index becomes its nav value.
3. Add a matching `<SidebarLink>` in [Sidebar.jsx](src/components/Sidebar/Sidebar.jsx) with that `index`, a `text` label, and an outlined `Icon` plus a filled `SelectedIcon` from `@mui/icons-material`.

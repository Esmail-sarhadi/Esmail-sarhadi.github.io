# Esmail Sarhadi — personal site

The website behind [github.com/Esmail-sarhadi](https://github.com/Esmail-sarhadi): an embedded-systems
and industrial-IoT portfolio built with React 19 and Vite, in English and Persian, with light and dark
themes.

**Every number on the page is data.** Stars, forks, releases, commit counts, the contribution heatmap and
the capability counts are read from `src/profile.json`, which is generated from the GitHub API by the
profile repository. Nothing is typed in by hand, so the page cannot go stale.

## Stack

- React 19 + Vite, no UI library and no animation library — the entrance and scroll animations are CSS
  driven by one shared `IntersectionObserver` (`src/components/Reveal.jsx`).
- Two languages and two themes from one component tree; the choice is remembered in `localStorage` and
  defaults to the system preference.
- No tracking, no cookies, no external requests other than Google Fonts.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run lint
```

## Refresh the data

```bash
node scripts/sync-data.mjs                 # from the profile repo on GitHub
node scripts/sync-data.mjs ../profile-repo # from a local checkout
```

## Deploy

The repo is a Vite project; Vercel detects it from `vercel.json`. Security headers and immutable caching
for hashed assets are set there.

## Project layout

```
src/
  components/   Nav, Hero, Method, Work, Caps, Activity, Contact, Backdrop, Reveal, Icon
  lib/          content.js (editorial layer), hooks.jsx (language, theme, observers)
  profile.json  generated data — do not edit by hand
```

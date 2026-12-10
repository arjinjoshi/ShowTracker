# ShowTracker

A movie and TV tracker built with React, TypeScript and Redux Toolkit. Browse what's trending, search any film or series, keep a watchlist of things to see, and record what you've already watched. All data comes from [The Movie Database (TMDB)](https://www.themoviedb.org/).

Your watchlist, watched list and theme preference are saved in the browser (`localStorage`), so there's no sign-up and no backend.

## Features

- **Trending:** the top movies and shows for today or this week, ranked. Today's #1 title is the backdrop behind the home-page hero.
- **Search:** look up movies or TV shows by title and switch between the two without retyping.
- **Movies:** Now playing, Popular, Top rated and Upcoming lists.
- **TV shows:** Airing today, On the air, Popular and Top rated lists.
- **Watchlist and Watched:** add or remove a title from any poster using the bookmark and eye buttons. The navbar shows how many titles each list holds. Each list has a Clear all button, which asks you to confirm first.
- **Light and dark mode:** follows your system setting on the first visit, toggles from the navbar, and is remembered after that. The theme is applied before the first paint, so the page never flashes the wrong colours.
- **Responsive and accessible:** the poster grid runs from 2 to 6 columns, keyboard focus is always visible, and reduced-motion settings are respected.
- **Feedback:** toast notifications on every add and remove, plus loading skeletons, empty states and error messages.

## Tech stack

| Area | Library |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (CSS-variable theme tokens) |
| State | Redux Toolkit, React Redux |
| Routing | React Router 7 |
| HTTP | Axios |
| Icons | lucide-react |
| Notifications | react-toastify |

## Getting started

### Prerequisites

- Node.js 20 or newer
- A free TMDB account and its **API Read Access Token**. Create one under TMDB → Settings → API.

### Setup

```bash
git clone https://github.com/arjinjoshi/ShowTracker.git
```

```bash
cd ShowTracker
```

```bash
npm install
```

Copy the example env file and add your token:

```bash
cp .env.example .env
```

```env
VITE_TMDB_API_KEY=your_api_key            # optional, not currently used
VITE_TMDB_API_KEY_ACCESS_TOKEN=your_read_access_token
```

### Run it

```bash
npm run dev
```

Then open http://localhost:5173.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── api/api.ts              # TMDB client: search, movie/tv lists, trending
├── components/
│   ├── Navbar.tsx          # Sticky nav with list counts and the theme toggle
│   ├── ThemeToggle.tsx     # Sun/moon button
│   ├── Hero.tsx            # Home opener with backdrop and search
│   ├── Searchbar.tsx       # Search form and the movie/TV selector
│   ├── ResultGrid.tsx      # Search results
│   ├── TrendingDatas.tsx   # Ranked trending section
│   ├── MediaGrid.tsx       # Responsive grid with loading, error and empty states
│   ├── MediaCard.tsx       # Poster card with watchlist and watched toggles
│   ├── SegmentedTabs.tsx   # Pill switcher used for every list
│   ├── PageHeader.tsx
│   └── EmptyState.tsx
├── hooks/
│   ├── hooks.ts            # Typed Redux hooks
│   └── useMediaList.ts     # Fetch-on-change hook that ignores stale responses
├── pages/
│   ├── HomePage.tsx
│   ├── BrowsePage.tsx      # Shared layout for Movies and TV shows
│   ├── Movies.tsx
│   ├── TVShows.tsx
│   ├── CollectionPage.tsx  # Shared layout for Watchlist and Watched
│   ├── WatchList.tsx
│   └── WatchHistory.tsx
├── redux/
│   ├── slices/             # search, watchList and watchHistory slices
│   └── store/store.ts
├── theme/                  # ThemeProvider and useTheme
├── utils/
│   ├── media.ts            # Converts TMDB results to one shape; image URL helpers
│   └── notify.ts           # Shared toast options
└── index.css               # Palette and light/dark theme tokens
```

## Theming

The palette is defined once in `src/index.css`. Each theme maps it onto semantic tokens such as `--bg`, `--surface`, `--fg`, `--muted` and `--accent`. The `@theme inline` block exposes those tokens as Tailwind utilities, for example `bg-surface`, `text-muted` and `bg-accent`.

| Colour | Hex | Dark mode | Light mode |
| --- | --- | --- | --- |
| Charcoal | `#262626` | Page background | Text on the orange accent |
| Navy | `#213448` | Cards, navbar | Body text, hero backdrop |
| Sage cream | `#E2E8CE` | Body text | Secondary surfaces |
| Sage | `#ACBFA4` | Muted text | Muted text (darkened for contrast) |
| Orange | `#FF7F11` | Accent, active states | Accent (darker shade for text) |

The theme is stored on `<html data-theme="light|dark">`. A small inline script in `index.html` sets it before React loads, and `ThemeProvider` keeps it in sync with `localStorage`.

## Deployment

The project includes a `vercel.json` with an SPA rewrite, so client-side routes work on refresh. To deploy on Vercel:

1. Import the repository.
2. Add `VITE_TMDB_API_KEY_ACCESS_TOKEN` as an environment variable.
3. Deploy. Vercel detects the Vite build automatically.

## Credits

Movie and TV data and images are provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.

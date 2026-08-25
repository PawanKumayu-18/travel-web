# Wanderpass — Travel Booking Frontend

A React + Vite frontend built for the existing `travel-web/server` Express/MongoDB
backend (auth, destinations, packages, bookings, payments, profile, reviews, admin).

## Stack

| Concern            | Choice                          | Why |
|---------------------|----------------------------------|-----|
| Build tool          | Vite                             | Instant dev server, native ESM, small optimized production bundles |
| UI                   | React 18                        | Matches your chosen framework |
| Styling             | Tailwind CSS + SCSS              | Tailwind for layout/utility speed; SCSS for the one signature component (`.ticket-card`) that needs custom pseudo-elements/clip effects Tailwind can't express cleanly |
| State/data           | Redux Toolkit + **RTK Query**    | RTK Query gives automatic caching, request de-duplication, and tag-based cache invalidation — this is what makes the app feel fast without hand-written loading/error boilerplate per page |
| Forms               | react-hook-form                  | Uncontrolled inputs = far fewer re-renders than controlled form state |
| Routing             | react-router-dom v6, code-split with `React.lazy` | Every route is its own JS chunk — the homepage doesn't download the admin panel's code |
| Icons/motion         | lucide-react, framer-motion (used sparingly) | Lightweight, tree-shakeable |

## Architecture

```
src/
  api/apiSlice.js          # single RTK Query base — all endpoints inject into this
  app/store.js              # Redux store
  features/<domain>/        # one folder per backend resource (auth, destinations,
                             # packages, bookings, payment, profile, reviews, admin,
                             # contact) — each has its own *Api.js with typed hooks
  components/
    layout/                 # Navbar, Footer, Layout
    common/                 # ErrorBoundary, RouteGuards, Loader, LazyImage
    ui/                     # Button, Input, TicketCard (signature element)
  pages/                    # one file per route, plus pages/admin/* for the admin panel
  routes/AppRoutes.jsx       # all routing + lazy imports + auth/admin guards in one place
  styles/global.scss         # Tailwind entry + the .ticket-card signature styling
```

This mirrors your backend's MVC split (`controllers/`, `routes/`, `models/`) —
each `features/<domain>/xApi.js` file maps 1:1 to a backend route file, so it's easy to
find where a given API call lives on either side.

### Data flow

Every screen calls a generated RTK Query hook (`useGetPackagesQuery()`, etc.).
RTK Query handles: caching per-argument, in-flight de-dupe, automatic refetch on
mutation (via `tagTypes`), and a normalized loading/error state — no manual
`useEffect` + `useState` fetching anywhere in the app.

### Auth

`authSlice` holds `{ user, token }`, persisted to `localStorage` so a refresh doesn't
log the user out. `apiSlice.js` attaches the token to every request and clears the
session automatically on a `401` response. `ProtectedRoute` / `AdminRoute` in
`components/common/RouteGuards.jsx` gate routes declaratively inside `AppRoutes.jsx`.

## Performance choices

- **Route-level code splitting** — every page in `AppRoutes.jsx` is `React.lazy`-loaded, so initial JS is just the shell.
- **Manual vendor chunking** (`vite.config.js`) — React, Redux, and UI libraries are split into separate cacheable chunks so a deploy that only changes app code doesn't invalidate the vendor cache.
- **Gzip + Brotli pre-compression** at build time (`vite-plugin-compression2`).
- **Bundle visualizer** (`dist/stats.html` after `npm run build`) to catch bloat early.
- **RTK Query caching** avoids redundant network calls when the same data (e.g. a package) is used on multiple screens.
- **`LazyImage`** component uses native `loading="lazy"` + `decoding="async"` for all images below the fold.
- **`react-hook-form`** avoids re-rendering the whole form on every keystroke.
- Respects `prefers-reduced-motion` (see `global.scss`).

## Getting started

```bash
cd travel-frontend
cp .env.example .env
npm install
npm run dev        # http://localhost:5173, proxies /api -> http://localhost:5000
```

Make sure your Express server (`travel-web/server`) is running on port 5000 —
`vite.config.js` proxies `/api/*` to it in development so there's no CORS setup needed.

```bash
npm run build       # production build -> dist/
npm run preview     # preview the production build locally
```

## Backend endpoints this frontend expects

Based on your `routes/` folder, adjust `features/*/xApi.js` if actual paths differ:

- `POST /api/auth/login`, `/register`, `/logout`, `/forgot-password`, `/reset-password/:token`
- `GET /api/destinations`, `/api/destinations/:id`
- `GET /api/packages`, `/api/packages/:id`, `/api/packages/search`
- `GET/POST /api/packages/:id/reviews`
- `POST /api/booking`, `GET /api/booking/my-bookings`, `GET /api/booking/:id`, `PATCH /api/booking/:id/cancel`
- `POST /api/payment/create-order`, `POST /api/payment/verify`
- `GET/PUT /api/profile`, `PUT /api/profile/change-password`
- `POST /api/contact`
- `GET /api/admin/stats`, `/api/admin/bookings`, `/api/admin/users`,
  CRUD on `/api/admin/destinations` and `/api/admin/packages`

## Next steps

- Wire `Payment.jsx`'s gateway call to your actual provider (Razorpay/Stripe) per `config/payment.js`.
- Add create/edit forms (currently list + delete only) to `AdminDestinations` / `AdminPackages`.
- Add `react-helmet-async` if you want per-page `<title>`/meta tags for SEO.

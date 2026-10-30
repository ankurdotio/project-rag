# Aurea frontend

A minimal burgundy and warm-ivory authentication interface, designed with Google
Stitch and implemented with React, Vite, JavaScript, Tailwind CSS, Redux Toolkit,
Axios, and React Router.

## Run locally

Use Node.js 22.12+ (or a newer supported LTS release).

```sh
# From the repository root
npm install --prefix backend
npm install --prefix frontend
cp backend/.env.example backend/.env
# Configure MongoDB and JWT secrets in backend/.env, then:
npm --prefix backend run dev

# In a second terminal:
npm --prefix frontend run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`).
MongoDB must be available and the backend configured for authentication to work.
The frontend does not contain demo credentials or a fake login.

Vite proxies `/api` to `http://127.0.0.1:3000`. If the backend runs elsewhere,
copy `frontend/.env.example` to `frontend/.env` and set `API_PROXY_TARGET`.
This is a server-side proxy setting, not a browser environment variable.
Use the same frontend hostname consistently so refresh cookies remain available.

## Four layers

- **API — `src/api/`:** Axios clients, backend API calls, credentials,
  error normalization, and single-flight token refresh/retry.
- **State — `src/state/`:** Redux auth/session state and a small bridge that lets
  Axios read or update tokens without importing the Redux store.
- **Hooks — `src/hooks/`:** session restoration, login/register/logout
  orchestration, form state, and backend-aligned client validation.
- **UI — `src/ui/`:** routed pages and reusable presentational components.
  UI components use hooks, never Axios or Redux dispatch directly.

Routes: `/login`, `/register`, `/account` (protected), `/` (session-aware
redirect), and a catch-all 404. Unsupported backend features such as password
reset, social login, and profile editing are intentionally not shown.

Access tokens stay in Redux memory, never localStorage or sessionStorage.
On reload, the backend's HttpOnly refresh cookie restores the session.
Protected requests refresh and retry once on 401; concurrent requests share one
refresh. Missing/revoked cookies return visitors to sign-in. Network/server
failures show explicit errors and retry UI instead of pretending to sign out.

## Build

```sh
npm --prefix frontend run build
```

The frontend uses `.js` modules and `.jsx` React components, with no TypeScript
or test tooling. Live authentication requires the configured Express backend
and MongoDB.

## Production

Build output is `frontend/dist`. Serve it from a static host or reverse proxy,
rewrite non-file frontend routes to `index.html`, and proxy `/api/v1/*` to
Express **before** the SPA fallback. Keep the frontend and API on the same origin
over HTTPS: the backend refresh cookie uses `SameSite=Strict`, a restricted API
path, and `Secure` in production. Set `NODE_ENV=production` on the backend.
The Vite development/preview proxy is not a production server.

## Design

Stitch project: https://stitch.withgoogle.com/projects/535771617549647136

The interface follows Stitch's editorial split layout, solid deep burgundy
(`#581b32`), warm ivory (`#faf8f5`), muted rose, generous spacing, serif headlines,
and architectural line motifs. Fonts use system stacks with no third-party
requests. Mobile layouts prioritize the form; focus indicators, labeled fields,
error announcements, password visibility, and reduced-motion support are included.

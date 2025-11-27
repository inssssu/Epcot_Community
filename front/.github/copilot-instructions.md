# Copilot instructions for this repository

This is a small Vite + React frontend app. The goal of these instructions is to help AI coding agents be productive quickly by describing the architecture, common workflows, code patterns, integration points, and a few concrete examples.

1. Project snapshot
- Build system: Vite (`vite`) with `@vitejs/plugin-react` (see `vite.config.js`).
- Entry: `src/main.jsx` renders `<App />` inside `BrowserRouter`.
- Routing: routes are declared in `src/App.jsx` (e.g. `/board/list`, `/file/list`, `/login`, `/myPage`).
- API client: `src/api/client.js` — axios instance with `baseURL: 'http://localhost:8080'` and `withCredentials: true`.

2. Important scripts (run from repo root)
- `npm install` — install deps.
- `npm run dev` — start Vite dev server (HMR).
- `npm run build` — production build.
- `npm run preview` — preview built output.
- `npm run lint` — run ESLint across the codebase.

3. High-level architecture & patterns
- UI: React components under `src/components` (shared pieces such as `Banner.jsx`).
- Pages: `src/pages` organized by feature and audience (e.g. `user/board`, `user/login`).
- Data flow: components call the shared `api` axios instance (`src/api/client.js`). Responses are used directly in components (no global state manager present).
- Session: authenticated user info is stored in `localStorage` under the key `currentUser` (see `Banner.jsx`). Components read this to decide UI state.
- Navigation: `useNavigate` and `useLocation` (React Router v7) are used widely; routes map directly to pages in `App.jsx`.

4. Integration & external dependencies
- Backend: expected at `http://localhost:8080`. API calls use endpoints like `GET /api/board` and `POST /api/auth/logout`.
- Axios is created with `withCredentials: true`, so backend must handle cookies/CORS accordingly.

5. Project-specific conventions and notable code examples
- File extensions: JSX files use `.jsx` and default exports; follow existing naming (e.g. `Banner.jsx`, `BoardList.jsx`).
- API usage example: in `src/pages/user/board/BoardList.jsx`:
  - `const res = await api.get('/api/board');` expects `res.data` with `{ notices, posts }`.
  - Board list pagination constants: `NOTICE_PAGE_SIZE = 5`, `POST_PAGE_SIZE = 10`.
- Auth UI flow example (in `src/components/Banner.jsx`):
  - Logout: `await api.post('/api/auth/logout')` then `localStorage.removeItem('currentUser')` and navigate to `/login`.
  - Current user is read from `localStorage` and/or received via a `currentUser` prop.

6. Known issues & quick fixes discovered in the code
- Typo in headers: `src/api/client.js` sets `"Contnent-Type"` instead of `"Content-Type"`. This should be corrected if sending JSON bodies.
- Hard-coded API base URL: `http://localhost:8080` is in code; for production or different environments, prefer `import.meta.env.VITE_API_BASE` (not currently used).

7. Debugging tips specific to this repo
- Network: Verify requests against `http://localhost:8080` and confirm CORS and cookie settings (axios has `withCredentials: true`).
- Routing: When a page doesn't render, check `src/App.jsx` route paths and component import paths (they are direct, no lazy-loading currently).
- Local state: `currentUser` may be read from `localStorage` — stale or malformed JSON will fall back to `null` (see `Banner.jsx` error handling).

8. Where to change/add functionality
- Add API endpoints or change base URL: edit `src/api/client.js` (or switch to `VITE_API_BASE` env var).
- New pages: add files under `src/pages` and register their routes in `src/App.jsx`.
- Shared components: add to `src/components` and reuse across pages.

9. Tests and CI
- There are no tests or CI configs in the repo to discover; when adding tests, follow the small-scope pattern used in components (unit test files colocated with components is acceptable).

10. If you modify code, be careful about:
- React version: app uses React 19 and React Router v7 — confirm compatibility when adding routing features.
- ESM module style: `package.json` has `"type": "module"`.

If any section is unclear or you want additional examples (unit test skeleton, environment variable migration, or a small patch to fix the `Content-Type` typo), tell me which piece to expand or implement next.

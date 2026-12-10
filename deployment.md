# Careerly deployment guide

## 1. Project overview

Careerly is a client-rendered job portal frontend. It currently provides public job discovery pages and role workspaces. Sign-in, posting, and several dashboard interactions are demonstration flows; they do not authenticate against or persist to a production server.

## 2. Technology stack and versions

- Vite 8.4.1, React and React DOM 19.3.1, TypeScript 7.0.2
- React Router DOM 7.18.7, Tailwind CSS 4.3.5, Recharts 3.11.3, Lucide React 1.88.0, React Hook Form 7.93.0
- `@vitejs/plugin-react` 6.3.1 and `@tailwindcss/vite` 4.3.5
- Versions are recorded in `package-lock.json`; use `npm ci` for reproducible installs.

## 3. System requirements

Use Node.js 20.19+ or 22.12+ and npm. Confirm with `node --version` and `npm --version`.

## 4. Project structure

```text
src/App.tsx             Pages and UI routes
src/data.ts             Seed-mode UI data (empty when seed mode is off)
src/seedData.ts         Demo fixtures
src/config/api.ts       Public API and seed configuration
src/services/           HTTP client and endpoint service functions
src/styles.css          Application styles
index.html              Vite entry document
vite.config.ts          Vite plugins
```

## 5. Install

From the repository root, run:

```bash
npm ci
```

## 6. Local development

Copy `.env.example` to `.env.local`, then run `npm run dev`. Open the local URL printed by Vite. `.env.local` is ignored by Git.

## 7. Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_ENABLE_SEED_DATA` | Set to `true` to show local sample listings and application rows; set to `false` to hide seed records. |
| `VITE_API_BASE_URL` | Public backend API base URL, for example `https://api.example.com/api`. |

Vite variables are embedded in browser assets and are public. Never put credentials, private tokens, database passwords, or secrets in `VITE_*` variables.

## 8. Seed mode

Set `VITE_ENABLE_SEED_DATA=true` in `.env.local` to enable the fixture dataset in `src/seedData.ts`. Set it to `false` to make the UI fixture exports empty. Restart Vite after changing environment variables. Seed mode is local demonstration data; browser `localStorage` demo interactions are not backend persistence.

## Local demonstration authentication

The login and registration pages can create device-local demo accounts. Password verifiers use PBKDF2 in the browser, and a local session protects dashboard routes from casual direct access. This is not production authentication: browser storage and client-side checks can be changed by the visitor, and there is no server identity, email verification, password recovery, or authorization. Use a real backend authentication provider before handling real users or data. The forgot-password page explicitly reports that reset is unavailable without that backend.

## 9. Backend integration status and contract

There is no backend server, database, auth provider, API specification, or credential in this repository. `VITE_API_BASE_URL` currently points to an example local address only. The API client and `portalService` provide a proposed integration surface; current page components do not call those service methods and continue to use the documented local demo behavior. The service methods do not make persistence work until a compatible server exists.

The proposed REST surface is:

- `GET /jobs` with `q`, `city`, `state`, `remote`, `category`, `experience`, `salaryMin`, `type`, `sort`, `page`, and `limit` query parameters; `GET /jobs/:id`.
- `GET /companies`; `GET /applications`; `POST /jobs/:id/applications` as multipart form data.
- `GET /me/saved-jobs`; `PUT` and `DELETE /me/saved-jobs/:jobId`.
- `GET` and `PUT /me/profile`; `PUT /me/resume` as multipart form data.
- `GET /me/notifications`; `PUT /me/notifications/:id/read`.
- `/admin/*` endpoints for overview, users, jobs, applications, and categories.
- `POST /auth/register`, `POST /auth/login`, and `POST /auth/logout`.

These paths are a proposed contract based on the frontend service layer, not evidence of an existing API. Before wiring protected pages, provide the real API base URL, endpoint documentation, request/response schemas, and authentication/session method. The server must enforce ownership and admin roles on every protected request; a client-side route guard is not authorization. Configure credentialed CORS for the deployed frontend origin. Never put server secrets in `VITE_*` variables.

## 10. Production build

Run `npm run build`; output is generated in `dist/`. To preview locally, run `npm run preview` and open the printed URL.

## 11. Create a Vercel account

Visit [vercel.com](https://vercel.com), create or sign in to an account, and verify your email if requested.

## 12â€“13. Put the project on GitHub

Create an empty repository on GitHub. In a terminal opened at this project, initialize Git only if it is not already initialized, then add and push the main branch:

```bash
git init
git add .
git commit -m "Prepare Careerly frontend"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/YOUR_REPOSITORY.git
git push -u origin main
```

If the repository already has a remote or commits, inspect `git status` and `git remote -v` and do not repeat initialization or overwrite the remote. `.gitignore` excludes `.env` files and build output. Commit `.env.example`, never `.env.local`.

## 14â€“16. Connect and configure Vercel

In Vercel choose **Add New â†’ Project**, import the GitHub repository, and keep the detected Vite settings:

- Install command: `npm install` (Vercel may use the lockfile-aware equivalent)
- Build command: `npm run build`
- Output directory: `dist`

Add `VITE_ENABLE_SEED_DATA=true` under Project Settings â†’ Environment Variables for a sample-data deployment. For a backend deployment use `false` and set `VITE_API_BASE_URL` to the public API base URL. Apply variables to the intended environments and redeploy after changing them. This project includes a `vercel.json` SPA rewrite so browser-history routes load `index.html` on direct visits and refreshes, following Vercel guidance.

## 17â€“18. Deploy and check

Deploy from the Vercel project page. Open the assigned URL and check `/`, `/jobs`, `/companies`, `/login`, `/app`, an invalid URL (404), and a nested URL after refresh. Check browser developer tools for failed assets or API requests. A deployed backend must allow the Vercel origin through its CORS policy.

## 19. Custom domain

In Vercel Project Settings â†’ Domains, add your domain and follow the displayed DNS instructions at your domain registrar. Wait for Vercel to verify the records and issue TLS before sharing the domain.

## 20. Troubleshooting

- **Build fails:** confirm Node meets the version requirement and run `npm ci`, then `npm run build` locally.
- **Deep link is missing:** confirm the project is detected as Vite and the deployment uses Vercel's SPA handling; do not add conflicting rewrites without a demonstrated need.
- **API request fails:** check the public API URL, backend availability, TLS, endpoint contract, and CORS allowlist.
- **No sample listings:** ensure `VITE_ENABLE_SEED_DATA=true`, then rebuild/restart.
- **Environment change is not visible:** Vite values are build-time; restart local Vite or redeploy on Vercel.
- **Large bundle notice:** current build includes a large chart/UI bundle. The build completes; route-level code splitting remains a worthwhile follow-up.

## 21â€“22. Update and redeploy

Make changes locally, run `npm run build`, then push to the connected production branch:

```bash
git add .
git commit -m "Update frontend functionality"
git push origin main
```

Vercel creates a deployment from the pushed commit. Push another branch to create a preview deployment (depending on project Git settings); merge into the production branch to deploy production.

## 23. Backend integration

Agree on API response shapes and authentication with the backend team. Set `VITE_ENABLE_SEED_DATA=false` and `VITE_API_BASE_URL`, then migrate pages from fixture imports to `portalService` calls with visible loading, empty, unauthorized, and retry/error states. Configure CORS on the backend. Authentication currently is only a local demo and must be replaced before production accounts or protected data are used.

## 24. Rollback

In Vercel Project â†’ Deployments, choose a previous known-good deployment and use **Promote to Production**. Revert the offending Git commit as well so the branch and deployed site remain aligned.

## 25. Maintenance checklist

- Keep Node/npm and locked dependencies current; review release notes before upgrades.
- Run `npm ci` and `npm run build` after dependency changes.
- Review `npm audit` output and assess fixes instead of blindly upgrading.
- Verify production and preview environment variables and never expose secrets in `VITE_*` variables.
- Test key routes and mobile layout after UI changes.
- Confirm backend availability, CORS, auth expiration, and API error states before enabling backend use.


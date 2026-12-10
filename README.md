# Careerly

Careerly is a Vite, React, and TypeScript job portal frontend with public discovery pages, role workspaces, responsive layouts, and optional demo fixtures. Registration and login are device-local demonstrations; they do not provide production authentication or protect real data. A production backend is not included.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm ci
Copy-Item .env.example .env.local
npm run dev
```

On macOS/Linux, replace the PowerShell copy command with `cp .env.example .env.local`. Set `VITE_ENABLE_SEED_DATA=true` to show sample listings. Vite environment changes require restarting the dev server.

## Build and preview

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Configuration and deployment

See [deployment.md](deployment.md) for environment variables, seed mode, backend integration boundaries, and the GitHub-to-Vercel workflow. Never put secrets in `VITE_*` variables.

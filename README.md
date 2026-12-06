# Careerly — Job Portal Management System

A responsive frontend-only job portal for job seekers, recruiters, and administrators. The demo includes public discovery pages, role-based workspaces, localStorage persistence, interactive tables, job search and filtering, bookmarking, application flows, forms, charts, and responsive navigation.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Choose a role from **Sign in** to preview its workspace. The demo accepts any valid email and password; no backend is required.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Demo persistence

The selected demo account, saved jobs, applications, and recruiter posted jobs are stored in browser `localStorage`. Clear the site's local storage to reset the demo.

## Stack

React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, Recharts, and React Hook Form.

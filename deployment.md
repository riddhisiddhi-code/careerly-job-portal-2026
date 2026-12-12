# Deployment

## Vercel

This is a standard React + Vite static frontend. Import the repository into Vercel and use the Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none required for the public jobs feed

The public jobs API is called directly from the browser over HTTPS and returns `Access-Control-Allow-Origin: *`. There is no private credential in the frontend and no separately deployed API server. The existing Vercel SPA rewrite supports client-side routes.

## Local development

```sh
npm install
npm run dev
```

## Public job data

Careerly requests `https://www.arbeitnow.com/api/job-board-api` with `fetch()`. The current first page contains up to 300 listings. Results are normalized and deduplicated by provider slug, then cached in `sessionStorage` for 30 minutes. Refreshing/retrying makes a new request. The API is Europe-focused; city/state filters search the location strings supplied by the provider, so locations outside its coverage will not match. Remote jobs use the provider’s explicit `remote` value. If a salary is missing, Careerly displays that it was not listed rather than estimating one.

The provider asks API users to link back to Arbeitnow. Careerly displays a source link for each listing. Review the provider’s [API information](https://www.arbeitnow.com/blog/job-board-api) and terms before commercial use.

## Limitations outside job search

The browser-only login/register demo and local dashboard state are not production authentication or durable server storage. A backend or hosted auth/database provider is needed for secure user accounts, cross-device saved jobs, and Careerly-hosted application submission. Current Apply Now links take users to the original job posting.

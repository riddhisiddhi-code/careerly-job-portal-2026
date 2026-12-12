# Careerly Job Portal

Careerly is a React + TypeScript + Vite frontend. Current job listings are fetched directly in the browser from Arbeitnow’s public jobs API. No Careerly backend, API key, or additional dependency is required for job search.

## Run locally

```sh
npm install
npm run dev
```

Build and preview the production frontend with `npm run build` and `npm run preview`.

The jobs feed is Europe-focused and may not have roles for every city or country. Listings are cached in the browser session for 30 minutes to limit repeat requests. Category, keyword, city, state, and remote filters run on the fetched real listings. Missing salaries are shown as “Salary not listed.” Apply Now opens the source listing. Every listing links back to Arbeitnow as requested by its public API terms.

The provider updates its data periodically; its API reports a 300-listing first page. Listings are current provider data, but coverage and freshness depend on the source. Finance or other smaller categories may return no matching roles.

Authentication and dashboard persistence remain frontend demonstrations; this project does not include a backend database or production identity provider.

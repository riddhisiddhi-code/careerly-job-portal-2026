import test from 'node:test';
import assert from 'node:assert/strict';
import { filterPublicJobs, fetchPublicJobs, normalizePublicJob } from '../src/services/publicJobs.ts';

const providerListing = overrides => ({
  slug: 'frontend-role-123',
  title: 'Frontend Developer',
  company_name: 'Example Employer',
  location: 'Berlin, Germany',
  remote: true,
  url: 'https://www.arbeitnow.com/view/frontend-role-123',
  tags: ['React', 'JavaScript'],
  job_types: ['Full-time'],
  description: '<p>Build accessible web applications.</p>',
  created_at: '2026-12-10T10:00:00Z',
  ...overrides,
});

test('normalizes genuine provider fields and ignores invalid listings', () => {
  const job = normalizePublicJob(providerListing());
  assert.equal(job.title, 'Frontend Developer');
  assert.equal(job.company, 'Example Employer');
  assert.equal(job.category, 'Technology');
  assert.equal(job.remote, true);
  assert.equal(job.type, 'Full-time');
  assert.match(job.url, /^https:\/\//);
  assert.equal(job.salary, 'Salary not listed');
  assert.equal(normalizePublicJob(providerListing({ company_name: '' })), null);
});

test('decodes encoded provider descriptions into readable text', () => {
  const job = normalizePublicJob(providerListing({ description: '<p>Security &amp;amp; Quality&nbsp;Assurance</p>' }));
  assert.equal(job.description, 'Security & Quality Assurance');
});

test('filters by category, keyword, city, and remote flag', () => {
  const jobs = [
    normalizePublicJob(providerListing()),
    normalizePublicJob(providerListing({ slug: 'designer-456', title: 'Product Designer', tags: ['Figma'], remote: false, location: 'Paris, France' })),
    normalizePublicJob(providerListing({ slug: 'marketing-789', title: 'Marketing Manager', tags: ['SEO'], remote: false, location: 'London, UK' })),
    normalizePublicJob(providerListing({ slug: 'finance-012', title: 'Finance Analyst', tags: ['Accounting'], remote: false, location: 'Dublin, Ireland' })),
  ];
  assert.equal(filterPublicJobs(jobs, { category: 'Technology' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { category: 'Design' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { category: 'Marketing' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { category: 'Finance' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { category: 'All Jobs' }).length, 4);
  assert.equal(filterPublicJobs(jobs, { q: 'accessible' }).length, 4);
  assert.equal(filterPublicJobs(jobs, { city: 'Berlin' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { state: 'France' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { category: 'Remote' }).length, 1);
  assert.equal(filterPublicJobs(jobs, { city: 'Tokyo' }).length, 0);
});

test('fetches once per request, deduplicates provider slugs, and works without browser storage', async () => {
  const originalFetch = globalThis.fetch;
  const originalWindow = globalThis.window;
  let calls = 0;
  globalThis.window = undefined;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({ data: [providerListing(), providerListing()] }), {
      headers: { 'Content-Type': 'application/json' },
    });
  };
  try {
    const jobs = await fetchPublicJobs(true);
    assert.equal(calls, 1);
    assert.equal(jobs.length, 1);
    assert.equal(jobs[0].source, 'Arbeitnow');
  } finally {
    globalThis.fetch = originalFetch;
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});

test('reports an API error so the UI can offer its retry state', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response('', { status: 503 });
  try {
    await assert.rejects(fetchPublicJobs(true), /returned 503/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

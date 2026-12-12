import type { Job } from '../data';

const EUROPE_JOBS_API = 'https://www.arbeitnow.com/api/job-board-api';
const CACHE_KEY = 'careerly-public-jobs-v2';
const CACHE_TTL = 30 * 60 * 1000;

type ArbeitnowJob = {
  slug?: string;
  company_name?: string;
  title?: string;
  description?: string;
  remote?: boolean;
  url?: string;
  tags?: string[];
  job_types?: string[];
  location?: string;
  created_at?: string;
  company_logo?: string;
  salary?: string;
};

type ArbeitnowResponse = { data?: ArbeitnowJob[]; links?: { next?: string | null } };

const categoryPatterns: Array<[string, RegExp]> = [
  ['Technology', /software|developer|engineer|engineering|technology|devops|cloud|cyber|data science|it\b/i],
  ['Design', /design|designer|creative|ux\b|ui\b|graphic|visual/i],
  ['Marketing', /marketing|seo|growth|brand|social media|communications|advertising/i],
  ['Finance', /finance|accounting|accountant|banking|financial|audit|tax\b/i],
];

function textOnly(value: string | undefined): string {
  if (!value) return '';
  let decoded = value;
  for (let pass = 0; pass < 2; pass += 1) {
    decoded = decoded.replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
      .replace(/&nbsp;|&#160;/gi, ' ').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
      .replace(/&amp;/gi, '&');
  }
  const plain = decoded.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return plain.length > 240 ? `${plain.slice(0, 237).trimEnd()}…` : plain;
}

function jobCategory(job: ArbeitnowJob): string {
  const searchable = `${job.title ?? ''} ${(job.tags ?? []).join(' ')} ${job.description ?? ''}`;
  return categoryPatterns.find(([, pattern]) => pattern.test(searchable))?.[0] ?? 'Other';
}

function postedLabel(value: string | undefined): string {
  const timestamp = Date.parse(value ?? '');
  if (!Number.isFinite(timestamp)) return 'Date not listed';
  const days = Math.max(0, Math.floor((Date.now() - timestamp) / 86_400_000));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  return new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function normalizePublicJob(raw: ArbeitnowJob): Job | null {
  const title = raw.title?.trim();
  const company = raw.company_name?.trim();
  const url = raw.url?.trim();
  const slug = raw.slug?.trim();
  if (!title || !company || !slug || !url || !/^https:\/\//i.test(url)) return null;
  const location = raw.location?.trim() || (raw.remote ? 'Remote' : 'Location not listed');
  const types = (raw.job_types ?? []).filter(Boolean);
  return {
    id: `arbeitnow-${slug}`,
    title,
    company,
    logo: company.slice(0, 1).toUpperCase(),
    color: '#2563eb',
    location,
    type: types[0] || 'Not specified',
    salary: raw.salary?.trim() || 'Salary not listed',
    category: jobCategory(raw),
    posted: postedLabel(raw.created_at),
    description: textOnly(raw.description),
    remote: Boolean(raw.remote),
    url,
    logoUrl: raw.company_logo,
    skills: (raw.tags ?? []).filter(Boolean).slice(0, 8),
    source: 'Arbeitnow',
    sourceUrl: 'https://www.arbeitnow.com',
    createdAt: raw.created_at ?? '',
  };
}

function readCache(): Job[] | null {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return null;
    const cache = JSON.parse(window.sessionStorage.getItem(CACHE_KEY) ?? 'null') as { expiresAt: number; jobs: Job[] } | null;
    return cache && cache.expiresAt > Date.now() && Array.isArray(cache.jobs) ? cache.jobs : null;
  } catch {
    return null;
  }
}

export async function fetchPublicJobs(force = false): Promise<Job[]> {
  if (!force) {
    const cached = readCache();
    if (cached) return cached;
  }
  const response = await fetch(EUROPE_JOBS_API, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`The job listings service returned ${response.status}.`);
  const payload = await response.json() as ArbeitnowResponse;
  if (!Array.isArray(payload.data)) throw new Error('The job listings service returned an unexpected response.');
  const unique = new Map<string, Job>();
  payload.data.forEach(raw => {
    const job = normalizePublicJob(raw);
    if (job) unique.set(String(job.id), job);
  });
  const jobs = [...unique.values()];
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ expiresAt: Date.now() + CACHE_TTL, jobs }));
    }
  } catch { /* Browser storage can be disabled; the in-memory UI still works. */ }
  return jobs;
}

export function filterPublicJobs(jobs: Job[], filters: {
  category?: string; q?: string; city?: string; state?: string; remote?: boolean;
}): Job[] {
  const q = filters.q?.trim().toLowerCase() ?? '';
  const city = filters.city?.trim().toLowerCase() ?? '';
  const state = filters.state?.trim().toLowerCase() ?? '';
  return jobs.filter(job => {
    const text = `${job.title} ${job.company} ${job.category} ${job.description ?? ''} ${(job.skills ?? []).join(' ')}`.toLowerCase();
    const location = job.location.toLowerCase();
    const categoryMatches = !filters.category || filters.category === 'All Jobs'
      || (filters.category === 'Remote' ? job.remote : job.category === filters.category);
    return categoryMatches && (!filters.remote || job.remote) && (!q || text.includes(q))
      && (!city || location.includes(city)) && (!state || location.includes(state));
  });
}


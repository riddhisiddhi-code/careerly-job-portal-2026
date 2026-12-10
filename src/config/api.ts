const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const apiConfig = {
  baseUrl: configuredBaseUrl?.replace(/\/$/, '') ?? '',
  timeoutMs: 12_000,
  seedDataEnabled: import.meta.env.VITE_ENABLE_SEED_DATA === 'true',
};

export const apiEndpoints = {
  jobs: '/jobs',
  companies: '/companies',
  applications: '/applications',
  savedJobs: '/me/saved-jobs',
  profile: '/me/profile',
  resume: '/me/resume',
  notifications: '/me/notifications',
  admin: {
    overview: '/admin/overview',
    users: '/admin/users',
    jobs: '/admin/jobs',
    applications: '/admin/applications',
    categories: '/admin/categories',
  },
  auth: { login: '/auth/login', register: '/auth/register', logout: '/auth/logout' },
} as const;

export function apiUrl(path: string): string {
  if (!apiConfig.baseUrl) throw new Error('VITE_API_BASE_URL is not configured.');
  return `${apiConfig.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

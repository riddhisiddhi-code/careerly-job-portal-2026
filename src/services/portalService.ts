import { apiConfig, apiEndpoints } from '../config/api';
import { ApiError, apiRequest } from './apiClient';
import { applications as seedApplications, companies as seedCompanies, jobs as seedJobs } from '../data';
import type { Job } from '../data';

export type JobSearch = {
  q?: string;
  city?: string;
  state?: string;
  remote?: boolean;
  category?: string;
  experience?: string;
  salaryMin?: number;
  type?: string;
  sort?: 'newest' | 'oldest' | 'salary_desc';
  page?: number;
  limit?: number;
};

export type ApplicationInput = {
  fullName: string;
  email: string;
  phone: string;
  coverLetter?: string;
  resume: File;
};

export type ProfileInput = {
  fullName: string;
  email: string;
  phone?: string;
  location?: string;
  education?: string;
  skills?: string[];
  experience?: string;
  summary?: string;
  interests?: string[];
};

function queryString(values: Record<string, string | number | boolean | undefined>) {
  const query = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== '') query.set(key, String(value));
  });
  const result = query.toString();
  return result ? `?${result}` : '';
}

function requireBackend(operation: string): never {
  throw new ApiError(`${operation} requires a connected backend. Demo fixtures do not persist this change.`);
}

export const portalService = {
  getJobs(search: JobSearch = {}) {
    if (apiConfig.seedDataEnabled) return Promise.resolve(seedJobs);
    return apiRequest<Job[]>(`${apiEndpoints.jobs}${queryString(search)}`);
  },
  getJob(id: number | string) {
    if (apiConfig.seedDataEnabled) {
      const job = seedJobs.find(item => item.id === Number(id));
      return job ? Promise.resolve(job) : Promise.reject(new ApiError('This job could not be found.', 404));
    }
    return apiRequest<Job>(`${apiEndpoints.jobs}/${encodeURIComponent(String(id))}`);
  },
  getCompanies() {
    if (apiConfig.seedDataEnabled) return Promise.resolve(seedCompanies);
    return apiRequest<typeof seedCompanies>(apiEndpoints.companies);
  },
  getApplications() {
    if (apiConfig.seedDataEnabled) return Promise.resolve(seedApplications);
    return apiRequest<unknown[]>(apiEndpoints.applications);
  },
  apply(jobId: number | string, input: ApplicationInput) {
    const form = new FormData();
    form.set('fullName', input.fullName);
    form.set('email', input.email);
    form.set('phone', input.phone);
    form.set('coverLetter', input.coverLetter ?? '');
    form.set('resume', input.resume);
    return apiRequest(`${apiEndpoints.jobs}/${encodeURIComponent(String(jobId))}/applications`, { method: 'POST', body: form });
  },
  getSavedJobs() {
    return apiRequest<Job[]>(apiEndpoints.savedJobs);
  },
  saveJob(jobId: number | string) {
    return apiRequest(`${apiEndpoints.savedJobs}/${encodeURIComponent(String(jobId))}`, { method: 'PUT' });
  },
  removeSavedJob(jobId: number | string) {
    return apiRequest<void>(`${apiEndpoints.savedJobs}/${encodeURIComponent(String(jobId))}`, { method: 'DELETE' });
  },
  getProfile() {
    return apiRequest<ProfileInput>(apiEndpoints.profile);
  },
  updateProfile(profile: ProfileInput) {
    return apiRequest<ProfileInput>(apiEndpoints.profile, { method: 'PUT', body: profile });
  },
  uploadResume(file: File) {
    const form = new FormData();
    form.set('resume', file);
    return apiRequest<{ url: string; name: string }>(apiEndpoints.resume, { method: 'PUT', body: form });
  },
  getNotifications() {
    return apiRequest<Array<{ id: string; message: string; read: boolean; createdAt: string }>>(apiEndpoints.notifications);
  },
  markNotificationRead(id: string) {
    return apiRequest<void>(`${apiEndpoints.notifications}/${encodeURIComponent(id)}/read`, { method: 'PUT' });
  },
  admin: {
    getOverview: () => apiRequest<Record<string, number>>(apiEndpoints.admin.overview),
    getUsers: () => apiRequest<unknown[]>(apiEndpoints.admin.users),
    getJobs: () => apiRequest<Job[]>(apiEndpoints.admin.jobs),
    createJob: (job: Partial<Job>) => apiRequest<Job>(apiEndpoints.admin.jobs, { method: 'POST', body: job }),
    updateJob: (id: number | string, job: Partial<Job>) => apiRequest<Job>(`${apiEndpoints.admin.jobs}/${encodeURIComponent(String(id))}`, { method: 'PUT', body: job }),
    deleteJob: (id: number | string) => apiRequest<void>(`${apiEndpoints.admin.jobs}/${encodeURIComponent(String(id))}`, { method: 'DELETE' }),
    getApplications: () => apiRequest<unknown[]>(apiEndpoints.admin.applications),
    updateApplicationStatus: (id: string, status: string) => apiRequest(`${apiEndpoints.admin.applications}/${encodeURIComponent(id)}`, { method: 'PATCH', body: { status } }),
    getCategories: () => apiRequest<unknown[]>(apiEndpoints.admin.categories),
  },
  // Use these explicitly when no server exists; never report a backend write as successful.
  unavailable(operation: string): never { return requireBackend(operation); },
};

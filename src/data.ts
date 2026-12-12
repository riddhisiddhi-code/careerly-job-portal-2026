import { apiConfig } from './config/api';
import * as seed from './seedData';

export type Job = seed.Job;
export type JobId = seed.JobId;

// UI-facing synchronous seed fixtures are empty in backend mode. Fetch backend
// records through portalService rather than silently showing demo records.
export const jobs: Job[] = apiConfig.seedDataEnabled ? seed.jobs : [];
export const companies = apiConfig.seedDataEnabled ? seed.companies : [];
export const applications = apiConfig.seedDataEnabled ? seed.applications : [];

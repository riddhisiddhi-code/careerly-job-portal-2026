import { apiConfig, apiUrl } from '../config/api';

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'ApiError';
  }
}

// Keep access tokens in memory and supply them from the future auth integration.
let accessToken: string | null = null;
export const setAccessToken = (token: string | null) => { accessToken = token; };

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown; timeoutMs?: number };

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { timeoutMs = apiConfig.timeoutMs, headers, body, ...init } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  const requestHeaders = new Headers(headers);
  if (accessToken) requestHeaders.set('Authorization', `Bearer ${accessToken}`);
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && !isForm) requestHeaders.set('Content-Type', 'application/json');
  try {
    const response = await fetch(apiUrl(path), {
      ...init,
      credentials: init.credentials ?? 'include',
      headers: requestHeaders,
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
      signal: controller.signal,
    });
    if (response.status === 204) return undefined as T;
    const payload = await response.json().catch(() => null) as { message?: string } | null;
    if (!response.ok) throw new ApiError(payload?.message || `Request failed (${response.status}).`, response.status);
    return payload as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') throw new ApiError('The request timed out. Please try again.');
    throw new ApiError('Could not reach the server. Check your connection and try again.');
  } finally {
    window.clearTimeout(timer);
  }
}

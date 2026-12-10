import axios from 'axios';
import { appConfig } from '@/config/env';

export const apiClient = axios.create({
  baseURL: appConfig.apiBaseUrl,
  withCredentials: true,
  withXSRFToken: true,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  timeout: 15_000,
});

/** Initialize Laravel Sanctum's CSRF cookie before a same-site SPA sign-in request. */
export async function initializeSanctumCsrf() {
  const apiOrigin = new URL(appConfig.apiBaseUrl).origin;
  return axios.get(`${apiOrigin}/sanctum/csrf-cookie`, {
    withCredentials: true,
    withXSRFToken: true,
    headers: { Accept: 'application/json' },
  });
}

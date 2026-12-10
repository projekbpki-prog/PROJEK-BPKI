import { apiClient, initializeSanctumCsrf } from '@/services/api/client';
import type { AuthenticatedUser, LoginCredentials } from '@/features/auth/types';

/**
 * Sanctum SPA authentication.
 *
 * Flow: bootstrap the CSRF cookie, POST the credentials, and let the browser
 * hold the session cookie (withCredentials). Axios sends X-XSRF-TOKEN
 * automatically because `withXSRFToken` is enabled on the client.
 *
 * The API wraps successful payloads in `{ data: ... }` (JSON Resource), so
 * responses are unwrapped here to keep callers simple.
 */

type ResourceEnvelope<T> = { data: T };

function unwrap<T>(payload: T | ResourceEnvelope<T>): T {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as ResourceEnvelope<T>).data;
  }
  return payload as T;
}

export async function login(credentials: LoginCredentials): Promise<AuthenticatedUser> {
  await initializeSanctumCsrf();
  const { data } = await apiClient.post<ResourceEnvelope<AuthenticatedUser>>(
    '/auth/login',
    credentials,
  );
  return unwrap<AuthenticatedUser>(data);
}

export async function logout(): Promise<void> {
  await apiClient.post('/auth/logout');
}

export async function fetchCurrentUser(): Promise<AuthenticatedUser | null> {
  try {
    const { data } = await apiClient.get<ResourceEnvelope<AuthenticatedUser>>('/user');
    return unwrap<AuthenticatedUser>(data);
  } catch (error) {
    if (isUnauthenticated(error)) return null;
    throw error;
  }
}

/** 401 from Laravel means "no active session", not a transport failure. */
function isUnauthenticated(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    (error as { response?: { status?: number } }).response?.status === 401
  );
}

/** Field-level errors from a 422 validation response, keyed by input name. */
export function getValidationErrors(error: unknown): Record<string, string[]> {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    (error as { response?: { status?: number } }).response?.status === 422
  ) {
    const errors = (error as { response?: { data?: { errors?: Record<string, string[]> } } })
      .response?.data?.errors;
    if (errors) return errors;
  }
  return {};
}

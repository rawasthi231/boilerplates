export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiRequestOptions {
  method?: ApiMethod;
  headers?: Record<string, string>;
  body?: unknown;
  params?: Record<string, string | number>;
  signal?: AbortSignal;
}

export async function apiFetch<T>(
  url: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { method = 'GET', headers = {}, body, params, signal } = options;
  let fullUrl = url;
  if (params) {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    fullUrl += `?${query}`;
  }
  const res = await fetch(fullUrl, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    signal,
    credentials: 'same-origin',
  });
  if (!res.ok) {
    // Centralized error handling
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || res.statusText);
  }
  return res.json() as Promise<T>;
}

// Example usage:
// const data = await apiFetch<User>('/api/user', { method: 'GET' });

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function postBackendJson<T>(
  path: string,
  body: unknown
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const result: unknown = await response.json();
  if (!response.ok) {
    const message =
      typeof result === 'object' && result !== null && 'error' in result &&
      typeof result.error === 'string'
        ? result.error
        : `Request failed (${response.status})`;
    throw new Error(message);
  }

  return result as T;
}

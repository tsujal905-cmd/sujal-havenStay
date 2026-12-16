/**
 * Base REST API helper built on the native Fetch API.
 * Uses ES6+ async/await, destructuring, spread/rest operators, and clean error handling.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

/**
 * Reusable Fetch wrapper for JSON REST endpoints.
 * @param {string} endpoint - Path relative to API_BASE_URL (e.g. '/properties')
 * @param {object} options - Fetch configuration options (method, body, signal, headers)
 */
export const apiRequest = async (endpoint, { headers = {}, ...restOptions } = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...restOptions,
  });

  if (!response.ok) {
    const errorMessage = `REST API Error (${response.status} ${response.statusText}) at ${endpoint}`;
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  // Some DELETE/204 responses return an empty body
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return null;
};

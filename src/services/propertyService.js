import { MOCK_PROPERTIES } from '../data/mockProperties';
import { apiRequest, API_BASE_URL } from './apiClient';

/**
 * Property Service Layer
 *
 * Uses the Fetch API to load properties dynamically from the local JSON Server REST API
 * (`GET /properties` and `GET /properties/:id`).
 *
 * Clearly distinguishes live REST API data from static demo fallback data (`MOCK_PROPERTIES`).
 */

let simulateError = false;

export const setSimulateError = (value) => {
  simulateError = Boolean(value);
};

export const getSimulateError = () => simulateError;

/**
 * Load all properties from the REST API using GET /properties.
 */
export const fetchProperties = async ({ signal } = {}) => {
  if (simulateError) {
    throw new Error(
      'Simulated API failure: Unable to reach REST endpoint (503 Service Unavailable).'
    );
  }

  try {
    const data = await apiRequest('/properties', { method: 'GET', signal });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error(
      `Could not connect to REST API at ${API_BASE_URL}/properties. Start JSON Server with "npm run server" or load offline demo data.`
    );
  }
};

/**
 * Load a single property by ID from the REST API using GET /properties/:id.
 */
export const fetchPropertyById = async (id, { signal } = {}) => {
  if (simulateError) {
    throw new Error('Simulated API failure: Could not load property details (500 Error).');
  }

  try {
    return await apiRequest(`/properties/${encodeURIComponent(id)}`, {
      method: 'GET',
      signal,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    if (err.status === 404) {
      throw new Error(`Property with ID "${id}" was not found on the server.`);
    }
    throw new Error(
      `REST API unavailable at ${API_BASE_URL}/properties/${id}.`
    );
  }
};

/**
 * Explicit static demo fallback (only invoked when the user chooses Offline Demo Mode
 * because the JSON Server REST backend is not running).
 */
export const getDemoProperties = () => [...MOCK_PROPERTIES];
export const getDemoPropertyById = (id) =>
  MOCK_PROPERTIES.find((property) => property.id === id) || null;

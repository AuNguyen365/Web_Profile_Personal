import axios, { AxiosInstance } from "axios";

/**
 * Create and configure axios instance
 */
const createApiClient = (): AxiosInstance => {
  // TODO: Configure axios instance with:
  // - baseURL from NEXT_PUBLIC_API_URL
  // - default headers
  // - interceptors for auth token
  // - error handling
  return axios.create();
};

export const apiClient = createApiClient();

/**
 * Add auth token to requests
 */
export const setAuthToken = (token: string): void => {
  // TODO: Implement setAuthToken
  // Set authorization header with Bearer token
};

/**
 * Remove auth token from requests
 */
export const removeAuthToken = (): void => {
  // TODO: Implement removeAuthToken
  // Remove authorization header
};

import config from '~/config';

/**
 * Interface for the API response.
 * @module utils/api
 * @template T - The type of the data in the response.
 * @property {string} status - The status of the response.
 * @property {string} message - The message of the response.
 * @property {T} data - The data of the response.
 * @property {Object} [pagination] - The pagination information of the response.
 * @property {number} [pagination.total] - The total number of items.
 * @property {number} [pagination.page] - The current page number.
 * @property {number} [pagination.pageSize] - The number of items per page.
 */
export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
  pagination?: {
    total: number;
    page: number;
    pageSize: number;
  };
}

/**
 * Fetches data from the API.
 * @param {string} url - The URL to fetch data from.
 * @returns {Promise<ApiResponse<T>>} The API response.
 */
export const fetcher = async (url: string) => {
  const res = await fetch(`${config.apiBaseUrl}${url}`);
  const json = await res.json();
  return json;
};
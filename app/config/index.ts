/**
 * Configuration for the application.
 * @module config/index
 */
const config = {
  /**
   * Base URL for the API.
   * @type {string}
   */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
};

/**
 * Export the configuration object.
 * @type {Object}
 */
export default config;
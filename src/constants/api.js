/**
 * API Configuration Constants
 * Centralized API endpoints and configuration
 */

export const API_CONFIG = {
  BASE_URL: 'https://www.omdbapi.com/',
  API_KEY: import.meta.env.VITE_OMDB_API_KEY || 'your_api_key_here',
  TIMEOUT: 10000, // 10 seconds
};

export const API_ENDPOINTS = {
  SEARCH: '',
  GET_BY_ID: '',
};

export const API_PARAMS = {
  SEARCH: 's',
  ID: 'i',
  TYPE: 'type',
  YEAR: 'y',
  PLOT: 'plot',
  PAGE: 'page',
};

export const MOVIE_TYPES = {
  ALL: '',
  MOVIE: 'movie',
  SERIES: 'series',
  EPISODE: 'episode',
};

export const PLOT_LENGTH = {
  SHORT: 'short',
  FULL: 'full',
};

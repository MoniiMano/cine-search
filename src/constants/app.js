/**
 * Application Constants
 * General app configuration and constants
 */

export const APP_CONFIG = {
  NAME: 'CineSearch',
  TAGLINE: 'Discover Your Next Favorite Movie',
  RESULTS_PER_PAGE: 10,
  DEBOUNCE_DELAY: 500, // milliseconds
  MIN_SEARCH_LENGTH: 2,
  MAX_SEARCH_LENGTH: 100,
};

export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 0.2,
    NORMAL: 0.3,
    SLOW: 0.5,
  },
  EASE: {
    DEFAULT: [0.4, 0, 0.2, 1],
    IN: [0.4, 0, 1, 1],
    OUT: [0, 0, 0.2, 1],
    IN_OUT: [0.4, 0, 0.6, 1],
  },
  SPRING: {
    SOFT: { type: 'spring', stiffness: 100, damping: 15 },
    MEDIUM: { type: 'spring', stiffness: 200, damping: 20 },
    STIFF: { type: 'spring', stiffness: 300, damping: 25 },
  },
};

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  API_ERROR: 'Unable to fetch data. Please try again.',
  NO_RESULTS: 'No movies found. Try a different search.',
  INVALID_SEARCH: 'Please enter a valid search term.',
  TIMEOUT: 'Request timed out. Please try again.',
  GENERIC: 'Something went wrong. Please try again.',
};

export const SUCCESS_MESSAGES = {
  SEARCH_SUCCESS: 'Movies loaded successfully!',
};

export const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/300x450/1C1920/FFC028?text=No+Image';

export const STORAGE_KEYS = {
  FAVORITES: 'cinesearch_favorites',
  RECENT_SEARCHES: 'cinesearch_recent_searches',
  THEME: 'cinesearch_theme',
};

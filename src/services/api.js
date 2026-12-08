/**
 * API Service Layer
 * Handles all HTTP requests with error handling and response transformation
 */

import { API_CONFIG, API_PARAMS, ERROR_MESSAGES } from '../constants';

/**
 * Custom API Error class
 */
class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Build URL with query parameters
 */
const buildUrl = (params = {}) => {
  const url = new URL(API_CONFIG.BASE_URL);
  url.searchParams.append('apikey', API_CONFIG.API_KEY);
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      url.searchParams.append(key, value);
    }
  });
  
  return url.toString();
};

/**
 * Generic fetch with timeout and error handling
 */
const fetchWithTimeout = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new ApiError(
        `HTTP error! status: ${response.status}`,
        response.status,
        null
      );
    }
    
    const data = await response.json();
    
    // OMDB specific error handling
    if (data.Response === 'False') {
      throw new ApiError(
        data.Error || ERROR_MESSAGES.API_ERROR,
        400,
        data
      );
    }
    
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new ApiError(ERROR_MESSAGES.TIMEOUT, 408, null);
    }
    
    if (error instanceof ApiError) {
      throw error;
    }
    
    throw new ApiError(
      error.message || ERROR_MESSAGES.NETWORK_ERROR,
      0,
      null
    );
  }
};

/**
 * Transform movie data to consistent format
 */
const transformMovieData = (movie) => {
  if (!movie) return null;
  
  return {
    id: movie.imdbID,
    title: movie.Title,
    year: movie.Year,
    type: movie.Type,
    poster: movie.Poster !== 'N/A' ? movie.Poster : null,
    plot: movie.Plot !== 'N/A' ? movie.Plot : null,
    rated: movie.Rated !== 'N/A' ? movie.Rated : null,
    released: movie.Released !== 'N/A' ? movie.Released : null,
    runtime: movie.Runtime !== 'N/A' ? movie.Runtime : null,
    genre: movie.Genre !== 'N/A' ? movie.Genre : null,
    director: movie.Director !== 'N/A' ? movie.Director : null,
    writer: movie.Writer !== 'N/A' ? movie.Writer : null,
    actors: movie.Actors !== 'N/A' ? movie.Actors : null,
    language: movie.Language !== 'N/A' ? movie.Language : null,
    country: movie.Country !== 'N/A' ? movie.Country : null,
    awards: movie.Awards !== 'N/A' ? movie.Awards : null,
    imdbRating: movie.imdbRating !== 'N/A' ? movie.imdbRating : null,
    imdbVotes: movie.imdbVotes !== 'N/A' ? movie.imdbVotes : null,
    metascore: movie.Metascore !== 'N/A' ? movie.Metascore : null,
    boxOffice: movie.BoxOffice !== 'N/A' ? movie.BoxOffice : null,
    production: movie.Production !== 'N/A' ? movie.Production : null,
    website: movie.Website !== 'N/A' ? movie.Website : null,
    ratings: movie.Ratings || [],
  };
};

/**
 * API Service Object
 */
export const apiService = {
  /**
   * Search movies by title
   * @param {string} query - Search query
   * @param {object} options - Additional search options
   * @returns {Promise<object>} Search results
   */
  searchMovies: async (query, options = {}) => {
    if (!query || query.trim().length === 0) {
      throw new ApiError(ERROR_MESSAGES.INVALID_SEARCH, 400, null);
    }
    
    const params = {
      [API_PARAMS.SEARCH]: query.trim(),
      [API_PARAMS.TYPE]: options.type || '',
      [API_PARAMS.YEAR]: options.year || '',
      [API_PARAMS.PAGE]: options.page || 1,
    };
    
    const url = buildUrl(params);
    const data = await fetchWithTimeout(url);
    
    return {
      movies: data.Search?.map(transformMovieData) || [],
      totalResults: parseInt(data.totalResults) || 0,
      page: options.page || 1,
    };
  },
  
  /**
   * Get movie details by IMDb ID
   * @param {string} id - IMDb ID
   * @param {string} plot - Plot length ('short' or 'full')
   * @returns {Promise<object>} Movie details
   */
  getMovieById: async (id, plot = 'full') => {
    if (!id) {
      throw new ApiError(ERROR_MESSAGES.INVALID_SEARCH, 400, null);
    }
    
    const params = {
      [API_PARAMS.ID]: id,
      [API_PARAMS.PLOT]: plot,
    };
    
    const url = buildUrl(params);
    const data = await fetchWithTimeout(url);
    
    return transformMovieData(data);
  },
  
  /**
   * Get multiple movies by IDs (batch request)
   * @param {string[]} ids - Array of IMDb IDs
   * @returns {Promise<object[]>} Array of movie details
   */
  getMoviesByIds: async (ids) => {
    if (!ids || ids.length === 0) {
      return [];
    }
    
    const promises = ids.map(id => 
      apiService.getMovieById(id).catch(error => {
        console.error(`Failed to fetch movie ${id}:`, error);
        return null;
      })
    );
    
    const results = await Promise.allSettled(promises);
    return results
      .filter(result => result.status === 'fulfilled' && result.value !== null)
      .map(result => result.value);
  },
};

export { ApiError };

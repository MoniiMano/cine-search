/**
 * useMovieSearch Hook
 * Manages movie search state, loading, errors, filters, and pagination
 */

import { useState, useCallback, useRef } from 'react';
import { apiService } from '../services';
import { APP_CONFIG } from '../constants';

export const useMovieSearch = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [filters, setFilters] = useState({
    type: '',
    year: '',
  });

  const latestRequestRef = useRef(0);

  /**
   * Search movies (accepts optional overrideFilters to avoid stale closures)
   */
  const searchMovies = useCallback(
    async (query, page = 1, shouldAppend = false, overrideFilters = null) => {
      if (!query || query.trim().length < APP_CONFIG.MIN_SEARCH_LENGTH) {
        latestRequestRef.current += 1;
        setMovies([]);
        setTotalResults(0);
        setHasMore(false);
        setError(null);
        setLoading(false);
        return;
      }

      const activeFilters = overrideFilters ?? filters;
      const requestId = ++latestRequestRef.current;

      setLoading(true);
      setError(null);

      try {
        const result = await apiService.searchMovies(query, {
          page,
          type: activeFilters.type,
          year: activeFilters.year,
        });

        if (requestId !== latestRequestRef.current) return;

        setMovies((prev) => {
          if (!shouldAppend) return result.movies;
          const existingIds = new Set(prev.map((m) => m.id));
          const uniqueNext = result.movies.filter((m) => !existingIds.has(m.id));
          return [...prev, ...uniqueNext];
        });
        setTotalResults(result.totalResults);
        setCurrentPage(page);

        const totalPages = Math.ceil(result.totalResults / APP_CONFIG.RESULTS_PER_PAGE);
        setHasMore(page < totalPages);
      } catch (err) {
        if (requestId !== latestRequestRef.current) return;

        setError(err.message);
        if (!shouldAppend) {
          setMovies([]);
          setTotalResults(0);
          setHasMore(false);
        }
      } finally {
        if (requestId === latestRequestRef.current) {
          setLoading(false);
        }
      }
    },
    [filters]
  );

  /**
   * Load more results (pagination)
   */
  const loadMore = useCallback(
    (query) => {
      if (!loading && hasMore) {
        searchMovies(query, currentPage + 1, true);
      }
    },
    [loading, hasMore, currentPage, searchMovies]
  );

  /**
   * Update filters and return the merged object
   */
  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  }, []);

  /**
   * Clear search results
   */
  const clearResults = useCallback(() => {
    latestRequestRef.current += 1;
    setMovies([]);
    setTotalResults(0);
    setCurrentPage(1);
    setHasMore(false);
    setError(null);
    setLoading(false);
  }, []);

  /**
   * Reset to initial state
   */
  const reset = useCallback(() => {
    clearResults();
    setFilters({ type: '', year: '' });
  }, [clearResults]);

  return {
    movies,
    loading,
    error,
    totalResults,
    currentPage,
    hasMore,
    filters,
    searchMovies,
    loadMore,
    updateFilters,
    clearResults,
    reset,
  };
};

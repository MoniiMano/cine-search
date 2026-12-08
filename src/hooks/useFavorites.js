/**
 * useFavorites Hook
 * Manages favorite movies with sessionStorage persistence
 */

import { useState, useCallback } from 'react';
import { storageService } from '../services';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => storageService.favorites.get());

  /**
   * Add movie to favorites
   */
  const addFavorite = useCallback((movie) => {
    const updated = storageService.favorites.add(movie);
    setFavorites(updated);
  }, []);

  /**
   * Remove movie from favorites
   */
  const removeFavorite = useCallback((movieId) => {
    const updated = storageService.favorites.remove(movieId);
    setFavorites(updated);
  }, []);

  /**
   * Toggle favorite status
   */
  const toggleFavorite = useCallback((movie) => {
    const updated = storageService.favorites.toggle(movie);
    setFavorites(updated);
  }, []);

  /**
   * Check if movie is favorited
   */
  const isFavorite = useCallback((movieId) => {
    return favorites.some(fav => fav.id === movieId);
  }, [favorites]);

  /**
   * Clear all favorites
   */
  const clearFavorites = useCallback(() => {
    storageService.removeItem('cinesearch_favorites');
    setFavorites([]);
  }, []);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };
};

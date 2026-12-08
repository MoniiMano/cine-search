/**
 * Session Storage Service
 * Handles browser sessionStorage operations with error handling
 */

import { STORAGE_KEYS } from '../constants';

/**
 * Check if sessionStorage is available
 */
const isStorageAvailable = () => {
  try {
    const test = '__storage_test__';
    sessionStorage.setItem(test, test);
    sessionStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};

/**
 * Storage Service Object
 */
export const storageService = {
  /**
   * Get item from storage
   */
  getItem: (key) => {
    if (!isStorageAvailable()) return null;
    
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from storage (${key}):`, error);
      return null;
    }
  },
  
  /**
   * Set item in storage
   */
  setItem: (key, value) => {
    if (!isStorageAvailable()) return false;
    
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to storage (${key}):`, error);
      return false;
    }
  },
  
  /**
   * Remove item from storage
   */
  removeItem: (key) => {
    if (!isStorageAvailable()) return false;
    
    try {
      sessionStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing from storage (${key}):`, error);
      return false;
    }
  },
  
  /**
   * Clear all storage
   */
  clear: () => {
    if (!isStorageAvailable()) return false;
    
    try {
      sessionStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  },
  
  /**
   * Favorites management
   */
  favorites: {
    get: () => storageService.getItem(STORAGE_KEYS.FAVORITES) || [],
    
    add: (movie) => {
      const favorites = storageService.favorites.get();
      const exists = favorites.some(fav => fav.id === movie.id);
      
      if (!exists) {
        favorites.unshift(movie);
        storageService.setItem(STORAGE_KEYS.FAVORITES, favorites);
      }
      
      return favorites;
    },
    
    remove: (movieId) => {
      const favorites = storageService.favorites.get();
      const filtered = favorites.filter(fav => fav.id !== movieId);
      storageService.setItem(STORAGE_KEYS.FAVORITES, filtered);
      return filtered;
    },
    
    toggle: (movie) => {
      const favorites = storageService.favorites.get();
      const exists = favorites.some(fav => fav.id === movie.id);
      
      if (exists) {
        return storageService.favorites.remove(movie.id);
      } else {
        return storageService.favorites.add(movie);
      }
    },
    
    isFavorite: (movieId) => {
      const favorites = storageService.favorites.get();
      return favorites.some(fav => fav.id === movieId);
    },
  },
  
  /**
   * Recent searches management
   */
  recentSearches: {
    get: () => storageService.getItem(STORAGE_KEYS.RECENT_SEARCHES) || [],
    
    add: (query) => {
      if (!query || query.trim().length === 0) return;
      
      const searches = storageService.recentSearches.get();
      const filtered = searches.filter(s => s.toLowerCase() !== query.toLowerCase());
      filtered.unshift(query.trim());
      
      // Keep only last 10 searches
      const limited = filtered.slice(0, 10);
      storageService.setItem(STORAGE_KEYS.RECENT_SEARCHES, limited);
      return limited;
    },

    remove: (query) => {
      const searches = storageService.recentSearches.get();
      const filtered = searches.filter(s => s.toLowerCase() !== query.toLowerCase());
      storageService.setItem(STORAGE_KEYS.RECENT_SEARCHES, filtered);
      return filtered;
    },

    clear: () => {
      storageService.removeItem(STORAGE_KEYS.RECENT_SEARCHES);
    },
  },
};

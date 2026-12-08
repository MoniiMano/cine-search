/**
 * useLocalStorage Hook
 * React hook wrapper for storage service
 */

import { useState, useEffect, useCallback } from 'react';
import { storageService } from '../services';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    const item = storageService.getItem(key);
    return item !== null ? item : initialValue;
  });

  useEffect(() => {
    storageService.setItem(key, storedValue);
  }, [key, storedValue]);

  const setValue = useCallback((value) => {
    setStoredValue(value);
  }, []);

  const removeValue = useCallback(() => {
    storageService.removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
};

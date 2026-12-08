/**
 * SearchBar Component
 * Unified search shell with keyboard shortcut (/), recent searches, and quick discovery chips
 */

import { memo, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Clock, Sparkles, Trash2 } from 'lucide-react';
import { Button } from '../ui';
import { useDebounce } from '../../hooks';
import { storageService } from '../../services';
import { APP_CONFIG } from '../../constants';

const QUICK_PICKS = [
  'Interstellar',
  'Inception',
  'Dune',
  'Breaking Bad',
  'Blade Runner',
  'The Dark Knight',
];

const SearchBar = ({
  value = '',
  onValueChange,
  onSearch,
  loading,
  className = '',
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => storageService.recentSearches.get());

  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const lastSubmittedRef = useRef(value);

  const debouncedQuery = useDebounce(value, APP_CONFIG.DEBOUNCE_DELAY);

  // Global "/" or Cmd/Ctrl+K shortcut to focus search
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.key === '/' && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setShowSuggestions(false);
        inputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Trigger debounced search when typed input settles
  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed === lastSubmittedRef.current) return;

    if (trimmed.length >= APP_CONFIG.MIN_SEARCH_LENGTH) {
      lastSubmittedRef.current = trimmed;
      storageService.recentSearches.add(trimmed);
      onSearch(trimmed);
    } else if (trimmed.length === 0 && lastSubmittedRef.current !== '') {
      lastSubmittedRef.current = '';
      onSearch('');
    }
  }, [debouncedQuery, onSearch]);

  const executeSearch = (searchQuery) => {
    const trimmed = searchQuery?.trim();
    if (trimmed && trimmed.length >= APP_CONFIG.MIN_SEARCH_LENGTH) {
      lastSubmittedRef.current = trimmed;
      onValueChange?.(trimmed);
      onSearch(trimmed);
      const updated = storageService.recentSearches.add(trimmed);
      if (updated) setRecentSearches(updated);
      setShowSuggestions(false);
    }
  };

  const handleClear = () => {
    lastSubmittedRef.current = '';
    onValueChange?.('');
    setShowSuggestions(false);
    onSearch('');
    inputRef.current?.focus();
  };

  const handleRemoveRecent = (e, term) => {
    e.stopPropagation();
    const updated = storageService.recentSearches.remove(term);
    setRecentSearches(updated);
  };

  const handleClearHistory = () => {
    storageService.recentSearches.clear();
    setRecentSearches([]);
    setShowSuggestions(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeSearch(value);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 bg-graphite-300 border border-graphite-50 focus-within:border-sunshine-400 focus-within:ring-2 focus-within:ring-sunshine-400/25 rounded-2xl p-2 shadow-panel transition-all duration-200">
          <div className="pl-3 text-sunshine-400 shrink-0">
            <Search size={20} />
          </div>

          <input
            ref={inputRef}
            type="text"
            placeholder="Search movies, series, episodes..."
            value={value}
            onChange={(e) => {
              onValueChange?.(e.target.value);
              const currentRecent = storageService.recentSearches.get();
              setRecentSearches(currentRecent);
              setShowSuggestions(currentRecent.length > 0);
            }}
            onFocus={() => {
              const currentRecent = storageService.recentSearches.get();
              setRecentSearches(currentRecent);
              setShowSuggestions(currentRecent.length > 0);
            }}
            maxLength={APP_CONFIG.MAX_SEARCH_LENGTH}
            aria-label="Search movies, series, or episodes"
            className="flex-1 min-w-0 bg-transparent text-cloud-200 placeholder-cloud-400/45 text-sm sm:text-base py-2 px-1 focus:outline-none"
          />

          {!value && (
            <kbd className="hidden sm:inline-flex items-center justify-center px-2 py-1 text-[11px] font-mono-meta text-cloud-400/70 bg-graphite-200 border border-graphite-50 rounded-lg shrink-0">
              /
            </kbd>
          )}

          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="p-2 rounded-xl text-cloud-400 hover:text-cloud-100 hover:bg-graphite-100 transition-colors cursor-pointer shrink-0"
            >
              <X size={17} />
            </button>
          )}

          <Button
            type="submit"
            size="medium"
            disabled={!value || value.trim().length < APP_CONFIG.MIN_SEARCH_LENGTH}
            loading={loading}
            className="shrink-0"
          >
            Search
          </Button>
        </div>
      </form>

      {/* Quick Discovery Chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cloud-400/75 mr-1">
          <Sparkles size={13} className="text-sunshine-400" />
          Try:
        </span>
        {QUICK_PICKS.map((pick) => {
          const isActive = value.trim().toLowerCase() === pick.toLowerCase();
          return (
            <button
              key={pick}
              type="button"
              onClick={() => executeSearch(pick)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-sunshine-400 text-graphite-400 border-sunshine-400 font-semibold'
                  : 'bg-graphite-100 text-cloud-300 border-graphite-50 hover:border-sunshine-400/50 hover:text-sunshine-300'
              }`}
            >
              {pick}
            </button>
          );
        })}
      </div>

      {/* Recent Searches Dropdown */}
      <AnimatePresence>
        {showSuggestions && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 right-0 top-[68px] bg-graphite-300 rounded-2xl shadow-card-hover border border-graphite-50 overflow-hidden z-40"
          >
            <div className="px-4 py-3 border-b border-graphite-50/70 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cloud-400">
                <Clock size={14} className="text-sunshine-400" />
                <span>Recent Searches</span>
              </div>
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1 text-xs text-cloud-400/80 hover:text-sunshine-400 transition-colors cursor-pointer"
              >
                <Trash2 size={12} />
                <span>Clear</span>
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto divide-y divide-graphite-50/35">
              {recentSearches.map((item) => (
                <div
                  key={item}
                  onClick={() => executeSearch(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') executeSearch(item);
                  }}
                  className="w-full px-4 py-3 hover:bg-graphite-100 text-cloud-300 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Search size={15} className="text-cloud-400/60 shrink-0" />
                    <span className="text-sm truncate">{item}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleRemoveRecent(e, item)}
                    aria-label={`Remove ${item} from recent searches`}
                    className="p-1 rounded-lg text-cloud-400/60 hover:text-cloud-100 hover:bg-graphite-200 transition-colors cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default memo(SearchBar);

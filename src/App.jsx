/**
 * App Component
 * Main application component orchestrating discovery, filtering, watchlist, and modal dossier
 */

import { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ArrowUp, Trash2, ArrowLeft, Film, ShieldCheck } from 'lucide-react';
import './index.css';

// Assets
import heroCinemaImg from './assets/cinema/hero-cinema.jpg';

// Layout Components
import { Header, Container, EmptyState, Footer, ErrorBoundary } from './components/layout';

// Feature Components
import {
  SearchBar,
  MovieGrid,
  FilterBar,
  LoadMoreTrigger,
  MovieDetailModal,
  HomeShowcase,
} from './components/features';

// UI Components
import { Button, Badge } from './components/ui';

// Hooks
import { useMovieSearch, useFavorites } from './hooks';

const parseYearNum = (yearStr) => {
  if (!yearStr) return 0;
  const match = String(yearStr).match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
};

function App() {
  const [searchInput, setSearchInput] = useState('');
  const [currentQuery, setCurrentQuery] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const {
    movies,
    loading,
    error,
    totalResults,
    hasMore,
    filters,
    searchMovies,
    loadMore,
    updateFilters,
    clearResults,
  } = useMovieSearch();

  const {
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  } = useFavorites();

  // Track scroll position for Back-to-Top pill
  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle search
  const handleSearch = useCallback(
    (query) => {
      setSearchInput(query);
      setCurrentQuery(query);
      setShowFavorites(false);
      if (query) {
        searchMovies(query, 1, false);
      } else {
        clearResults();
      }
    },
    [searchMovies, clearResults]
  );

  // Handle filter changes immediately without stale closure
  const handleFilterChange = useCallback(
    (newFilters) => {
      const mergedFilters = { ...filters, ...newFilters };
      updateFilters(newFilters);
      if (currentQuery) {
        searchMovies(currentQuery, 1, false, mergedFilters);
      }
    },
    [filters, updateFilters, searchMovies, currentQuery]
  );

  // Handle clear filters
  const handleClearFilters = useCallback(() => {
    const resetFilters = { type: '', year: '' };
    updateFilters(resetFilters);
    if (currentQuery) {
      searchMovies(currentQuery, 1, false, resetFilters);
    }
  }, [updateFilters, searchMovies, currentQuery]);

  // Handle load more
  const handleLoadMore = useCallback(() => {
    if (currentQuery) {
      loadMore(currentQuery);
    }
  }, [loadMore, currentQuery]);

  // Toggle watchlist view
  const handleFavoritesClick = useCallback(() => {
    setShowFavorites((prev) => !prev);
  }, []);

  // Return to main discover stage
  const handleHomeClick = useCallback(() => {
    setShowFavorites(false);
    setSearchInput('');
    setCurrentQuery('');
    clearResults();
  }, [clearResults]);

  // Open detail modal
  const handleMovieClick = useCallback((movie) => {
    setSelectedMovie(movie);
  }, []);

  // Sort loaded movies client-side
  const sortedMovies = useMemo(() => {
    const list = showFavorites ? favorites : movies;
    if (sortBy === 'relevance') return list;

    const copy = [...list];
    if (sortBy === 'year_desc') {
      return copy.sort((a, b) => parseYearNum(b.year) - parseYearNum(a.year));
    }
    if (sortBy === 'year_asc') {
      return copy.sort((a, b) => parseYearNum(a.year) - parseYearNum(b.year));
    }
    if (sortBy === 'title_asc') {
      return copy.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    }
    return copy;
  }, [showFavorites, favorites, movies, sortBy]);

  const hasSearched = currentQuery.length > 0;
  const hasResults = sortedMovies.length > 0;
  const isHomeLanding = !showFavorites && !hasSearched && !loading;

  const favoriteStats = useMemo(() => {
    const movieCount = favorites.filter((f) => f.type === 'movie').length;
    const seriesCount = favorites.filter((f) => f.type === 'series').length;
    return { movieCount, seriesCount };
  }, [favorites]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-graphite-200 text-cloud-300 flex flex-col">
        {/* Header */}
        <Header
          onFavoritesClick={handleFavoritesClick}
          onHomeClick={handleHomeClick}
          showFavorites={showFavorites}
          favoritesCount={favorites.length}
        />

        {/* Main Content */}
        <main className="flex-1 py-8 sm:py-10 lg:py-12">
          <Container>
            {/* Hero / Search Stage */}
            {!showFavorites && (
              <motion.section
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={isHomeLanding ? 'mb-10' : 'mb-7'}
              >
                {isHomeLanding ? (
                  <div className="relative rounded-3xl border border-graphite-50 hover-lighting-card overflow-hidden shadow-panel px-5 sm:px-10 py-10 sm:py-14">
                    {/* Real Screening Room Photography Backdrop */}
                    <img
                      src={heroCinemaImg}
                      alt="Private cinema screening room with golden 35mm projector beam"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-graphite-400/75"
                    />
                    {/* Solid-color blurred warm projection glow (no CSS gradients) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-sunshine-400/15 blur-3xl"
                    />

                    <div className="relative z-10">
                      <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-8">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-graphite-300/90 border border-sunshine-400/35 mb-4">
                          <ShieldCheck size={13} className="text-sunshine-400" />
                          <span className="text-[11px] font-mono-meta uppercase tracking-widest text-cloud-200">
                            Verified Film &amp; TV Archive
                          </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cloud-50 tracking-tight leading-tight mb-3">
                          Find Your Next{' '}
                          <span className="text-sunshine-400">Screen Obsession</span>
                        </h1>

                        <p className="text-sm sm:text-base text-cloud-300/90 leading-relaxed">
                          Explore official studio posters, IMDb &amp; Rotten Tomatoes ratings,
                          full cast credits, and curated genre screenings.
                        </p>
                      </div>

                      <div className="max-w-3xl mx-auto">
                        <SearchBar
                          value={searchInput}
                          onValueChange={setSearchInput}
                          onSearch={handleSearch}
                          loading={loading}
                        />
                      </div>

                      <div className="mt-7 pt-5 border-t border-cloud-300/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-cloud-300/80 font-mono-meta">
                        <span>IMDb Verified Titles</span>
                        <span className="text-sunshine-400">•</span>
                        <span>Rotten Tomatoes &amp; Metascore</span>
                        <span className="text-sunshine-400">•</span>
                        <span>Instant Watchlist</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full">
                    <SearchBar
                      value={searchInput}
                      onValueChange={setSearchInput}
                      onSearch={handleSearch}
                      loading={loading}
                    />
                  </div>
                )}
              </motion.section>
            )}

            {/* Home Showcase when idle */}
            {isHomeLanding && (
              <HomeShowcase
                onSelectQuery={handleSearch}
                onMovieClick={handleMovieClick}
                onFavoriteToggle={toggleFavorite}
                isFavorite={isFavorite}
              />
            )}

            {/* Filters Section (when searching) */}
            {!showFavorites && hasSearched && (
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mb-6"
              >
                <FilterBar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              </motion.section>
            )}

            {/* Results Metadata Bar */}
            {!showFavorites && hasSearched && !error && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="flex flex-wrap items-center gap-2 text-sm text-cloud-400">
                  {loading && movies.length === 0 ? (
                    <span className="font-mono-meta text-sunshine-400">
                      Searching archive for &ldquo;{currentQuery}&rdquo;...
                    </span>
                  ) : (
                    <>
                      <span>Showing</span>
                      <Badge variant="primary" size="small" className="font-mono-meta">
                        {movies.length} / {totalResults}
                      </Badge>
                      <span>results for</span>
                      <span className="font-semibold text-cloud-100">
                        &ldquo;{currentQuery}&rdquo;
                      </span>
                      {filters.type && (
                        <Badge variant="outline" size="small" className="capitalize">
                          {filters.type}
                        </Badge>
                      )}
                      {filters.year && (
                        <Badge variant="outline" size="small" className="font-mono-meta">
                          {filters.year}
                        </Badge>
                      )}
                    </>
                  )}
                </div>

                {movies.length > 0 && (
                  <button
                    type="button"
                    onClick={handleHomeClick}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-cloud-400 hover:text-sunshine-400 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                    <span>Back to Screening Room</span>
                  </button>
                )}
              </div>
            )}

            {/* Watchlist Header */}
            {showFavorites && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="surface-card hover-lighting-card rounded-2xl p-5 sm:p-6 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <Film size={18} className="text-sunshine-400" />
                    <span className="text-[11px] font-mono-meta uppercase tracking-widest text-sunshine-400">
                      Saved Collection
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-cloud-100">
                    Your Watchlist
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs sm:text-sm text-cloud-400">
                    <span>
                      <strong className="text-cloud-100 font-mono-meta">{favorites.length}</strong>{' '}
                      {favorites.length === 1 ? 'title' : 'titles'} saved
                    </span>
                    {favoriteStats.movieCount > 0 && (
                      <Badge variant="outline" size="small">
                        {favoriteStats.movieCount} Movies
                      </Badge>
                    )}
                    {favoriteStats.seriesCount > 0 && (
                      <Badge variant="outline" size="small">
                        {favoriteStats.seriesCount} Series
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    variant="outline"
                    size="small"
                    onClick={() => setShowFavorites(false)}
                  >
                    <ArrowLeft size={14} />
                    <span>Discover</span>
                  </Button>

                  {favorites.length > 0 && (
                    <Button
                      variant="danger"
                      size="small"
                      onClick={clearFavorites}
                    >
                      <Trash2 size={14} />
                      <span>Clear All</span>
                    </Button>
                  )}
                </div>
              </motion.div>
            )}

            {/* Error Banner */}
            {error && !showFavorites && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-7 bg-graphite-300 border border-red-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex items-start gap-3 flex-1">
                  <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={20} />
                  <div>
                    <h3 className="text-sm font-bold text-cloud-100 mb-0.5">
                      No Results Returned
                    </h3>
                    <p className="text-sm text-cloud-400">{error}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {(filters.type || filters.year) && (
                    <Button
                      variant="outline"
                      size="small"
                      onClick={handleClearFilters}
                    >
                      Reset Filters
                    </Button>
                  )}
                  <Button
                    variant="primary"
                    size="small"
                    onClick={() => handleSearch(currentQuery)}
                  >
                    Retry
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Results Grid / List or Empty States */}
            <AnimatePresence mode="wait">
              {(hasResults || (loading && !showFavorites && hasSearched)) && (
                <motion.section
                  key={showFavorites ? 'favorites-results' : 'search-results'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MovieGrid
                    movies={sortedMovies}
                    loading={loading}
                    viewMode={showFavorites ? 'grid' : viewMode}
                    onFavoriteToggle={toggleFavorite}
                    isFavorite={isFavorite}
                    onMovieClick={handleMovieClick}
                  />

                  {!showFavorites && hasMore && (
                    <LoadMoreTrigger
                      onLoadMore={handleLoadMore}
                      loading={loading}
                      hasMore={hasMore}
                    />
                  )}
                </motion.section>
              )}

              {!loading && !hasResults && !isHomeLanding && !error && (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  {showFavorites ? (
                    <EmptyState
                      type="favorites"
                      action={() => setShowFavorites(false)}
                      actionLabel="Explore Movies"
                    />
                  ) : (
                    <EmptyState
                      type="noResults"
                      action={handleClearFilters}
                      actionLabel="Clear Filters"
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </Container>
        </main>

        {/* Footer */}
        <Footer />

        {/* Back to Top Floating Pill */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-sunshine-400 text-graphite-400 shadow-glow-sunshine hover:bg-sunshine-300 transition-colors flex items-center justify-center cursor-pointer"
            >
              <ArrowUp size={18} strokeWidth={2.5} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Full Movie Detail Modal */}
        <MovieDetailModal
          movie={selectedMovie}
          isOpen={Boolean(selectedMovie)}
          onClose={() => setSelectedMovie(null)}
          isFavorite={selectedMovie ? isFavorite(selectedMovie.id) : false}
          onFavoriteToggle={toggleFavorite}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;

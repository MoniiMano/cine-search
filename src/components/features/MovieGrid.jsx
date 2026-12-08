/**
 * MovieGrid Component
 * Responsive Grid or List layout for displaying movie cards
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import MovieCard from './MovieCard';
import MovieCardSkeleton from './MovieCardSkeleton';

const MovieGrid = ({
  movies = [],
  loading = false,
  onFavoriteToggle,
  isFavorite,
  onMovieClick,
  viewMode = 'grid',
  skeletonCount = 10,
}) => {
  if (loading && movies.length === 0) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className={
        viewMode === 'list'
          ? 'flex flex-col gap-3.5'
          : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6'
      }
    >
      {movies.map((movie, index) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          index={index}
          viewMode={viewMode}
          onFavoriteToggle={onFavoriteToggle}
          isFavorite={isFavorite?.(movie.id)}
          onMovieClick={onMovieClick}
        />
      ))}
    </motion.div>
  );
};

export default memo(MovieGrid);

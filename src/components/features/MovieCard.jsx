/**
 * MovieCard Component
 * Displays movie information in Grid or List layout with cinema hover lighting (no CSS gradients)
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, ArrowUpRight, Eye, Star } from 'lucide-react';
import { Card, Badge } from '../ui';
import PosterArtwork from './PosterArtwork';

const MovieCard = ({
  movie,
  onFavoriteToggle,
  isFavorite = false,
  onMovieClick,
  viewMode = 'grid',
  index = 0,
}) => {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavoriteToggle?.(movie);
  };

  const handleCardClick = () => {
    onMovieClick?.(movie);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index, 12) * 0.03, duration: 0.25 }}
      >
        <Card
          onClick={handleCardClick}
          className="group p-3.5 sm:p-4 flex items-center gap-4 sm:gap-5"
        >
          {/* Compact Poster Thumbnail */}
          <div className="w-16 sm:w-20 aspect-[2/3] rounded-xl overflow-hidden border border-graphite-50 group-hover:border-sunshine-400/60 transition-colors shrink-0 bg-graphite-300">
            <PosterArtwork
              src={movie.poster}
              alt={movie.title}
              title={movie.title}
              year={movie.year}
              type={movie.type}
              imgClassName="group-hover:scale-105"
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              {movie.type && (
                <Badge variant="subtle" size="small" className="uppercase">
                  {movie.type}
                </Badge>
              )}
              {movie.year && (
                <span className="text-xs font-mono-meta text-cloud-400 flex items-center gap-1">
                  <Calendar size={12} className="text-sunshine-400" />
                  {movie.year}
                </span>
              )}
              {movie.imdbRating && (
                <span className="inline-flex items-center gap-1 text-xs font-mono-meta font-semibold text-sunshine-400">
                  <Star size={12} className="fill-sunshine-400" />
                  {movie.imdbRating}
                </span>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-bold text-cloud-100 group-hover:text-sunshine-400 transition-colors truncate">
              {movie.title}
            </h3>

            <p className="text-xs font-mono-meta text-cloud-400/65 mt-1">
              IMDb ID: {movie.id}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleFavoriteClick}
              aria-label={isFavorite ? 'Remove from watchlist' : 'Add to watchlist'}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-sunshine-400 border-sunshine-400 text-graphite-400'
                  : 'bg-graphite-300 border-graphite-50 text-cloud-300 hover:border-sunshine-400/50 hover:text-sunshine-400'
              }`}
            >
              <Heart size={16} className={isFavorite ? 'fill-graphite-400' : ''} />
            </button>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-graphite-300 border border-graphite-50 text-xs font-semibold text-cloud-300 group-hover:bg-sunshine-400 group-hover:text-graphite-400 group-hover:border-sunshine-400 transition-colors">
              <span>Inspect</span>
              <ArrowUpRight size={14} />
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 12) * 0.04, duration: 0.28 }}
      className="h-full"
    >
      <Card
        onClick={handleCardClick}
        className="group relative h-full flex flex-col"
      >
        {/* Poster Container */}
        <div className="relative aspect-[2/3] bg-graphite-300 overflow-hidden">
          <PosterArtwork
            src={movie.poster}
            alt={movie.title}
            title={movie.title}
            year={movie.year}
            type={movie.type}
            imgClassName="group-hover:scale-105 group-hover:brightness-110"
          />

          {/* Solid Scrim + Ambient Sunshine Projector Glow on Hover (No CSS Gradients) */}
          <div className="absolute inset-0 bg-graphite-400/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-24 rounded-full bg-sunshine-400/35 blur-2xl"
            />
            <span className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sunshine-400 text-graphite-400 text-xs font-bold shadow-glow-sunshine transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
              <Eye size={14} />
              Quick View
            </span>
          </div>

          {/* Type Badge & Optional IMDb Rating */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
            {movie.type && (
              <Badge variant="primary" size="small" className="uppercase shadow-card">
                {movie.type}
              </Badge>
            )}
            {movie.imdbRating && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-graphite-300/95 border border-sunshine-400/45 text-[11px] font-mono-meta font-bold text-sunshine-400 shadow-card">
                <Star size={10} className="fill-sunshine-400" />
                {movie.imdbRating}
              </span>
            )}
          </div>

          {/* Watchlist Heart Button */}
          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? 'Remove from watchlist' : 'Add to watchlist'}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-150 cursor-pointer shadow-card ${
              isFavorite
                ? 'bg-sunshine-400 border-sunshine-400 text-graphite-400 scale-105'
                : 'bg-graphite-300/90 border-cloud-400/20 text-cloud-200 hover:bg-graphite-200 hover:border-sunshine-400/60 hover:text-sunshine-400'
            }`}
          >
            <Heart size={15} className={isFavorite ? 'fill-graphite-400' : ''} />
          </button>
        </div>

        {/* Card Footer Metadata */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-3 border-t border-graphite-50/40 group-hover:border-sunshine-400/35 transition-colors">
          <h3 className="text-sm sm:text-base font-bold text-cloud-100 line-clamp-2 leading-snug group-hover:text-sunshine-400 transition-colors">
            {movie.title}
          </h3>

          <div className="flex items-center justify-between gap-2 pt-1">
            {movie.year ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-meta text-cloud-400">
                <Calendar size={13} className="text-sunshine-400" />
                {movie.year}
              </span>
            ) : (
              <span className="text-xs text-cloud-400/50">—</span>
            )}

            <span className="text-[11px] font-medium text-cloud-400/70 group-hover:text-sunshine-300 transition-colors inline-flex items-center gap-0.5">
              Details
              <ArrowUpRight size={12} />
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default memo(MovieCard);

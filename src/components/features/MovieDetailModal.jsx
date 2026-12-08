/**
 * MovieDetailModal Component
 * Rich editorial detail view fetching full OMDb metadata
 */

import { memo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Heart,
  Star,
  Clock,
  Calendar,
  Award,
  ExternalLink,
  Users,
  Clapperboard,
  Globe,
  DollarSign,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { apiService } from '../../services';
import { Badge, Button, Skeleton } from '../ui';
import PosterArtwork from './PosterArtwork';

const MovieDetailContent = ({
  movie,
  onClose,
  isFavorite,
  onFavoriteToggle,
}) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    apiService
      .getMovieById(movie.id, 'full')
      .then((fullData) => {
        if (!cancelled) {
          setDetails(fullData);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Could not load full movie details.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [movie.id, retryCount]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryCount((c) => c + 1);
  };

  const activeMovie = details || movie;

  const handleCopyTitle = async () => {
    const label = `${activeMovie?.title || ''} (${activeMovie?.year || ''})`;
    try {
      await navigator.clipboard.writeText(label);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const genres = activeMovie?.genre
    ? activeMovie.genre.split(',').map((g) => g.trim()).filter(Boolean)
    : [];

  const rottenTomatoes = activeMovie?.ratings?.find(
    (r) => r.Source === 'Rotten Tomatoes'
  )?.Value;

  return (
    <motion.div
      key="movie-modal-panel"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-4xl bg-graphite-100 border border-graphite-50 rounded-3xl shadow-card-hover overflow-hidden my-auto max-h-[90vh] flex flex-col"
    >
      {/* Top Modal Bar */}
      <div className="flex items-center justify-between px-5 sm:px-7 py-4 bg-graphite-300 border-b border-graphite-50/70">
        <div className="flex items-center gap-2.5 flex-wrap">
          {activeMovie.type && (
            <Badge variant="primary" size="small" className="uppercase">
              {activeMovie.type}
            </Badge>
          )}
          {activeMovie.rated && (
            <Badge variant="outline" size="small">
              {activeMovie.rated}
            </Badge>
          )}
          {activeMovie.year && (
            <span className="text-xs font-mono-meta text-cloud-400 flex items-center gap-1">
              <Calendar size={13} className="text-sunshine-400" />
              {activeMovie.year}
            </span>
          )}
          {activeMovie.runtime && (
            <span className="text-xs font-mono-meta text-cloud-400 flex items-center gap-1">
              <Clock size={13} className="text-sunshine-400" />
              {activeMovie.runtime}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="w-9 h-9 rounded-xl bg-graphite-200 border border-graphite-50 text-cloud-300 hover:text-sunshine-400 hover:border-sunshine-400/50 transition-colors flex items-center justify-center cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="overflow-y-auto p-5 sm:p-7">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Column: Poster + Quick Actions */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="aspect-[2/3] w-full max-w-[260px] mx-auto md:max-w-none rounded-2xl overflow-hidden border border-graphite-50 bg-graphite-300 shadow-card">
              <PosterArtwork
                src={activeMovie.poster}
                alt={activeMovie.title}
                title={activeMovie.title}
                year={activeMovie.year}
                type={activeMovie.type}
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <Button
                variant={isFavorite ? 'primary' : 'outline'}
                fullWidth
                onClick={() => onFavoriteToggle?.(movie)}
              >
                <Heart
                  size={16}
                  className={isFavorite ? 'fill-graphite-400' : ''}
                />
                {isFavorite ? 'Saved in Watchlist' : 'Add to Watchlist'}
              </Button>

              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  variant="secondary"
                  size="small"
                  onClick={handleCopyTitle}
                >
                  {copied ? <Check size={14} className="text-sunshine-400" /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy Title'}
                </Button>

                <a
                  href={`https://www.imdb.com/title/${movie.id}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-graphite-300 text-cloud-300 border border-graphite-50 hover:border-sunshine-400/50 hover:text-sunshine-400 transition-colors"
                >
                  <span>IMDb</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Metadata */}
          <div className="md:col-span-8 flex flex-col gap-5">
            <div>
              <h2
                id="modal-movie-title"
                className="text-2xl sm:text-3xl font-extrabold text-cloud-100 tracking-tight leading-tight"
              >
                {activeMovie.title}
              </h2>

              {genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {genres.map((genre) => (
                    <span
                      key={genre}
                      className="px-3 py-1 rounded-lg bg-graphite-200 border border-graphite-50 text-xs font-medium text-cloud-300"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Loading Skeleton for Detailed Fields */}
            {loading && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <Skeleton height="68px" />
                  <Skeleton height="68px" />
                  <Skeleton height="68px" />
                </div>
                <Skeleton count={3} height="16px" />
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Skeleton height="54px" />
                  <Skeleton height="54px" />
                </div>
              </div>
            )}

            {/* Error Notice */}
            {!loading && error && (
              <div className="bg-graphite-300 border border-red-500/35 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-cloud-300">
                  <AlertCircle size={18} className="text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
                <Button size="small" variant="outline" onClick={handleRetry}>
                  Retry
                </Button>
              </div>
            )}

            {/* Full Details */}
            {!loading && !error && details && (
              <>
                {/* Ratings Strip */}
                {(details.imdbRating || details.metascore || rottenTomatoes) && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {details.imdbRating && (
                      <div className="bg-graphite-200 border border-graphite-50 rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                          <Star size={13} className="text-sunshine-400 fill-sunshine-400" />
                          <span>IMDb Rating</span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-bold font-mono-meta text-sunshine-400">
                            {details.imdbRating}
                          </span>
                          <span className="text-xs text-cloud-400/70">/ 10</span>
                        </div>
                        {details.imdbVotes && (
                          <p className="text-[11px] text-cloud-400/70 mt-0.5 font-mono-meta">
                            {details.imdbVotes} votes
                          </p>
                        )}
                      </div>
                    )}

                    {rottenTomatoes && (
                      <div className="bg-graphite-200 border border-graphite-50 rounded-2xl p-3.5">
                        <div className="text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                          Rotten Tomatoes
                        </div>
                        <span className="text-xl font-bold font-mono-meta text-cloud-100">
                          {rottenTomatoes}
                        </span>
                        <p className="text-[11px] text-cloud-400/70 mt-0.5">Tomatometer</p>
                      </div>
                    )}

                    {details.metascore && (
                      <div className="bg-graphite-200 border border-graphite-50 rounded-2xl p-3.5">
                        <div className="text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                          Metascore
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-bold font-mono-meta text-cloud-100">
                            {details.metascore}
                          </span>
                          <span className="text-xs text-cloud-400/70">/ 100</span>
                        </div>
                        <p className="text-[11px] text-cloud-400/70 mt-0.5">Metacritic</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Synopsis */}
                {details.plot && (
                  <div className="bg-graphite-200/70 border border-graphite-50/60 rounded-2xl p-4 sm:p-5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-sunshine-400 mb-2">
                      Synopsis
                    </h3>
                    <p className="text-sm sm:text-base text-cloud-300 leading-relaxed">
                      {details.plot}
                    </p>
                  </div>
                )}

                {/* Awards Callout */}
                {details.awards && (
                  <div className="bg-sunshine-400/10 border border-sunshine-400/30 rounded-2xl p-4 flex items-start gap-3">
                    <Award size={18} className="text-sunshine-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sunshine-300 mb-0.5">
                        Awards & Recognition
                      </p>
                      <p className="text-sm text-cloud-200">{details.awards}</p>
                    </div>
                  </div>
                )}

                {/* Credits & Production Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {details.director && (
                    <div className="bg-graphite-200 border border-graphite-50/70 rounded-xl p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                        <Clapperboard size={13} className="text-sunshine-400" />
                        <span>Director</span>
                      </div>
                      <p className="text-sm font-medium text-cloud-200">{details.director}</p>
                    </div>
                  )}

                  {details.actors && (
                    <div className="bg-graphite-200 border border-graphite-50/70 rounded-xl p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                        <Users size={13} className="text-sunshine-400" />
                        <span>Cast</span>
                      </div>
                      <p className="text-sm font-medium text-cloud-200">{details.actors}</p>
                    </div>
                  )}

                  {(details.language || details.country) && (
                    <div className="bg-graphite-200 border border-graphite-50/70 rounded-xl p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                        <Globe size={13} className="text-sunshine-400" />
                        <span>Origin & Language</span>
                      </div>
                      <p className="text-sm font-medium text-cloud-200">
                        {[details.country, details.language].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  )}

                  {(details.boxOffice || details.released) && (
                    <div className="bg-graphite-200 border border-graphite-50/70 rounded-xl p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-cloud-400 mb-1">
                        <DollarSign size={13} className="text-sunshine-400" />
                        <span>Release & Box Office</span>
                      </div>
                      <p className="text-sm font-medium text-cloud-200">
                        {[details.released, details.boxOffice].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const MovieDetailModal = ({
  movie,
  isOpen,
  onClose,
  isFavorite = false,
  onFavoriteToggle,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="movie-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-graphite-400/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-movie-title"
      >
        <MovieDetailContent
          key={movie.id}
          movie={movie}
          onClose={onClose}
          isFavorite={isFavorite}
          onFavoriteToggle={onFavoriteToggle}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default memo(MovieDetailModal);

/**
 * FeaturedArchiveStrip Component
 * Displays real curated cinema posters & verified IMDb ratings on the home screen
 */

import { memo, useEffect, useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { apiService, storageService } from '../../services';
import MovieCard from './MovieCard';
import MovieCardSkeleton from './MovieCardSkeleton';

const FEATURED_IMDB_IDS = [
  'tt0816692', // Interstellar
  'tt0468569', // The Dark Knight
  'tt1375666', // Inception
  'tt0903747', // Breaking Bad
  'tt0245429', // Spirited Away
];

const CACHE_KEY = 'cinesearch_featured_archive_v1';

const FeaturedArchiveStrip = ({ onMovieClick, onFavoriteToggle, isFavorite }) => {
  const [featured, setFeatured] = useState(() => storageService.getItem(CACHE_KEY) || []);
  const [loading, setLoading] = useState(() => !storageService.getItem(CACHE_KEY)?.length);

  useEffect(() => {
    const cached = storageService.getItem(CACHE_KEY);
    if (cached && cached.length > 0) return;

    let cancelled = false;
    apiService
      .getMoviesByIds(FEATURED_IMDB_IDS)
      .then((items) => {
        if (!cancelled && items.length > 0) {
          setFeatured(items);
          storageService.setItem(CACHE_KEY, items);
        }
      })
      .catch(() => {
        // Silently degrade if offline or API key is unconfigured
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loading && featured.length === 0) {
    return null;
  }

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <span className="text-[11px] font-mono-meta uppercase tracking-widest text-sunshine-400">
            Verified Studio Index
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-cloud-100 mt-1">
            Featured Screening Picks
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-graphite-300 border border-graphite-50 text-xs text-cloud-300 self-start sm:self-auto">
          <ShieldCheck size={14} className="text-sunshine-400 shrink-0" />
          <span>Official OMDb &amp; IMDb Posters</span>
          <Star size={12} className="text-sunshine-400 fill-sunshine-400 shrink-0" />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <MovieCardSkeleton key={idx} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
          {featured.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              index={index}
              onMovieClick={onMovieClick}
              onFavoriteToggle={onFavoriteToggle}
              isFavorite={isFavorite?.(movie.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default memo(FeaturedArchiveStrip);

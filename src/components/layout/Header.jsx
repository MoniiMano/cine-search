/**
 * Header Component
 * Main navigation header with solid palette branding and view switcher
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Film, Heart, Compass } from 'lucide-react';
import { APP_CONFIG } from '../../constants';
import Container from './Container';

const Header = ({
  onFavoritesClick,
  onHomeClick,
  showFavorites = false,
  favoritesCount = 0,
}) => {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-0 z-40 surface-header"
    >
      <Container>
        <div className="h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={onHomeClick}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-sunshine-400 text-graphite-400 flex items-center justify-center shadow-glow-sunshine transition-transform duration-200 group-hover:scale-105">
              <Film size={22} strokeWidth={2.25} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-cloud-100 group-hover:text-sunshine-400 transition-colors">
                  {APP_CONFIG.NAME}
                </span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-md bg-graphite-100 border border-graphite-50 text-[10px] font-mono-meta uppercase tracking-widest text-sunshine-400">
                  OMDb
                </span>
              </div>
              <p className="text-xs text-cloud-400/75 hidden sm:block">
                {APP_CONFIG.TAGLINE}
              </p>
            </div>
          </button>

          {/* Navigation Pill Switcher */}
          <nav className="flex items-center gap-1.5 bg-graphite-200 border border-graphite-50 rounded-2xl p-1">
            <button
              type="button"
              onClick={() => showFavorites && onHomeClick?.()}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                !showFavorites
                  ? 'bg-sunshine-400 text-graphite-400 shadow-card'
                  : 'text-cloud-400 hover:text-cloud-200 hover:bg-graphite-100'
              }`}
            >
              <Compass size={16} />
              <span>Discover</span>
            </button>

            <button
              type="button"
              onClick={onFavoritesClick}
              aria-label="View watchlist"
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                showFavorites
                  ? 'bg-sunshine-400 text-graphite-400 shadow-card'
                  : 'text-cloud-400 hover:text-cloud-200 hover:bg-graphite-100'
              }`}
            >
              <Heart
                size={16}
                className={showFavorites ? 'fill-graphite-400' : favoritesCount > 0 ? 'text-sunshine-400' : ''}
              />
              <span>Watchlist</span>
              {favoritesCount > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono-meta font-bold leading-none ${
                    showFavorites
                      ? 'bg-graphite-400 text-sunshine-400'
                      : 'bg-sunshine-400 text-graphite-400'
                  }`}
                >
                  {favoritesCount > 99 ? '99+' : favoritesCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </Container>
    </motion.header>
  );
};

export default memo(Header);

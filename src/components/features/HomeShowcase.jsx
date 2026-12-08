/**
 * HomeShowcase Component
 * Real movie posters, cinema photography collections with interactive hover lighting, and trust strip
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, SlidersHorizontal, Heart, Film, ShieldCheck } from 'lucide-react';
import { Card } from '../ui';
import FeaturedArchiveStrip from './FeaturedArchiveStrip';

import scifiImg from '../../assets/cinema/collection-scifi.jpg';
import noirImg from '../../assets/cinema/collection-noir.jpg';
import seriesImg from '../../assets/cinema/theater-screen.jpg';
import animationImg from '../../assets/cinema/collection-animation.jpg';

const COLLECTIONS = [
  {
    id: 'scifi',
    tag: 'COLLECTION 01 · SCI-FI',
    title: 'Cosmic & Sci-Fi Epics',
    description: 'Vast worlds, time dilation, and existential futures.',
    primaryQuery: 'Interstellar',
    picks: ['Interstellar', 'Blade Runner', 'Dune'],
    image: scifiImg,
    imageAlt: 'Astronaut facing a glowing ringed planet in deep space',
  },
  {
    id: 'noir',
    tag: 'COLLECTION 02 · THRILLER',
    title: 'Mystery & Neo-Noir',
    description: 'Shadowy investigations, twists, and razor-sharp suspense.',
    primaryQuery: 'Shutter Island',
    picks: ['Memento', 'Zodiac', 'Prisoners'],
    image: noirImg,
    imageAlt: 'Rain-slicked city alley illuminated by warm streetlamp',
  },
  {
    id: 'series',
    tag: 'COLLECTION 03 · SERIES',
    title: 'Prestige Television',
    description: 'Critically acclaimed multi-season dramas and miniseries.',
    primaryQuery: 'Breaking Bad',
    picks: ['Breaking Bad', 'Chernobyl', 'Severance'],
    image: seriesImg,
    imageAlt: 'Cinema screening room illuminated by golden projection beam',
  },
  {
    id: 'animation',
    tag: 'COLLECTION 04 · ANIMATION',
    title: 'Animated Masterworks',
    description: 'Hand-crafted storytelling and visionary animation.',
    primaryQuery: 'Spirited Away',
    picks: ['Spirited Away', 'Spider-Man', 'Toy Story'],
    image: animationImg,
    imageAlt: 'Lantern-lit hilltop railway station overlooking twilight valley',
  },
];

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Verified IMDb & Critic Data',
    detail: 'Every title links directly to official IMDb IDs, Rotten Tomatoes scores, and Metascore.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Studio-Grade Filtering',
    detail: 'Filter by Movie, Series, or Episode alongside release year and instant sorting.',
  },
  {
    icon: Heart,
    title: 'Personal Watchlist',
    detail: 'Bookmark films and shows into your session watchlist and switch Grid/List layouts.',
  },
];

const HomeShowcase = ({
  onSelectQuery,
  onMovieClick,
  onFavoriteToggle,
  isFavorite,
}) => {
  return (
    <div className="space-y-12">
      {/* Live Featured Archive Strip with Real Posters */}
      <FeaturedArchiveStrip
        onMovieClick={onMovieClick}
        onFavoriteToggle={onFavoriteToggle}
        isFavorite={isFavorite}
      />

      {/* Curated Collections with Real Photography & Hover Lighting */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <span className="text-[11px] font-mono-meta uppercase tracking-widest text-sunshine-400">
              Curated Screening Room
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-cloud-100 mt-1">
              Explore by Mood &amp; Genre
            </h2>
          </div>
          <span className="text-xs text-cloud-400/75">
            Hover to illuminate · Click any collection or pick
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.3 }}
            >
              <Card
                onClick={() => onSelectQuery(col.primaryQuery)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectQuery(col.primaryQuery);
                  }
                }}
                className="group min-h-[240px] sm:min-h-[260px] p-5 sm:p-6 flex flex-col justify-between"
              >
                {/* Real Cinema Backdrop Image */}
                <img
                  src={col.image}
                  alt={col.imageAlt}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500 z-0"
                />

                {/* Solid Dark Scrim (lightens slightly on hover for illumination) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-graphite-400/75 group-hover:bg-graphite-400/60 transition-colors duration-300 z-0"
                />

                {/* Ambient Warm Projector Light Accent on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-44 h-14 rounded-full bg-sunshine-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                />

                {/* Foreground Content */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="space-y-2 max-w-md">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-meta uppercase tracking-widest text-graphite-400 bg-sunshine-400 px-2.5 py-1 rounded-md font-bold shadow-card">
                      <Film size={11} />
                      {col.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-cloud-50 group-hover:text-sunshine-300 transition-colors pt-1">
                      {col.title}
                    </h3>
                    <p className="text-sm text-cloud-300/90 leading-relaxed">
                      {col.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 pt-4 mt-4 border-t border-cloud-300/15 flex-wrap">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {col.picks.map((pick) => (
                      <button
                        key={pick}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectQuery(pick);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-graphite-300/90 border border-cloud-300/20 text-xs font-medium text-cloud-200 hover:bg-sunshine-400 hover:text-graphite-400 hover:border-sunshine-400 transition-colors cursor-pointer"
                      >
                        {pick}
                      </button>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-sunshine-400 group-hover:translate-x-0.5 transition-transform">
                    Explore
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industry Trust & Feature Highlights Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              hoverable
              className="bg-graphite-300 p-5 flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-graphite-100 border border-graphite-50 text-sunshine-400 flex items-center justify-center shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-cloud-100 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-cloud-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </Card>
          );
        })}
      </section>
    </div>
  );
};

export default memo(HomeShowcase);

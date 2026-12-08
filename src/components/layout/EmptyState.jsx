/**
 * EmptyState Component
 * Editorial empty states backed by real cinema room photography (no CSS gradients)
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Search, Heart, Film, AlertCircle } from 'lucide-react';
import { Button } from '../ui';
import theaterScreenImg from '../../assets/cinema/theater-screen.jpg';

const EmptyState = ({
  type = 'search',
  title,
  description,
  action,
  actionLabel,
  className = '',
}) => {
  const icons = {
    search: Search,
    noResults: Film,
    favorites: Heart,
    error: AlertCircle,
    default: Film,
  };

  const Icon = icons[type] || icons.default;

  const defaultMessages = {
    search: {
      title: 'Start Your Screening',
      description: 'Search across thousands of films, series, and episodes above.',
    },
    noResults: {
      title: 'No Matching Titles',
      description: 'Try broadening your search query or resetting the format and year filters.',
    },
    favorites: {
      title: 'Your Watchlist Is Empty',
      description: 'Tap the heart button on any poster to save titles to your personal watchlist.',
    },
    error: {
      title: 'Unable to Load Titles',
      description: 'Something interrupted the request. Please try again in a moment.',
    },
  };

  const content = defaultMessages[type] || { title, description };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`relative surface-card hover-lighting-card rounded-3xl overflow-hidden flex flex-col items-center justify-center text-center px-6 py-16 sm:py-20 ${className}`}
    >
      {/* Real Cinema Photography Backdrop */}
      <img
        src={theaterScreenImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-graphite-300/80" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-16 h-16 rounded-2xl bg-graphite-200/95 border border-sunshine-400/45 flex items-center justify-center mb-6 shadow-glow-sunshine">
          <Icon size={26} className="text-sunshine-400" />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-cloud-100 mb-2.5">
          {title || content.title}
        </h2>

        <p className="text-sm sm:text-base text-cloud-300/85 max-w-md mb-7 leading-relaxed">
          {description || content.description}
        </p>

        {action && actionLabel && (
          <Button onClick={action} size="medium">
            {actionLabel}
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default memo(EmptyState);

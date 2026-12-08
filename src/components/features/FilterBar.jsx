/**
 * FilterBar Component
 * Segmented media type switcher, year filter, sort order, and Grid/List toggle
 */

import { memo } from 'react';
import { RotateCcw, LayoutGrid, List, Film, Tv, Clapperboard, Layers } from 'lucide-react';
import { Select, Button } from '../ui';
import { MOVIE_TYPES } from '../../constants';

const TYPE_TABS = [
  { value: MOVIE_TYPES.ALL, label: 'All', icon: Layers },
  { value: MOVIE_TYPES.MOVIE, label: 'Movies', icon: Film },
  { value: MOVIE_TYPES.SERIES, label: 'Series', icon: Tv },
  { value: MOVIE_TYPES.EPISODE, label: 'Episodes', icon: Clapperboard },
];

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'year_desc', label: 'Newest First' },
  { value: 'year_asc', label: 'Oldest First' },
  { value: 'title_asc', label: 'Title A–Z' },
];

const FilterBar = ({
  filters,
  onFilterChange,
  onClearFilters,
  sortBy = 'relevance',
  onSortChange,
  viewMode = 'grid',
  onViewModeChange,
  className = '',
}) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 65 }, (_, i) => currentYear - i);

  const yearOptions = [
    { value: '', label: 'All Years' },
    ...years.map((year) => ({ value: year.toString(), label: year.toString() })),
  ];

  const hasActiveFilters = Boolean(filters.type || filters.year);

  return (
    <div
      className={`surface-card rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4 ${className}`}
    >
      {/* Left: Segmented Type Switcher */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-cloud-400/75">
          Format
        </span>
        <div className="inline-flex flex-wrap items-center gap-1 bg-graphite-300 border border-graphite-50 rounded-xl p-1">
          {TYPE_TABS.map(({ value, label, icon: Icon }) => {
            const isActive = filters.type === value;
            return (
              <button
                key={label}
                type="button"
                onClick={() => onFilterChange({ type: value })}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-sunshine-400 text-graphite-400 shadow-card'
                    : 'text-cloud-400 hover:text-cloud-200 hover:bg-graphite-100'
                }`}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Year, Sort, View Mode & Reset */}
      <div className="flex flex-wrap sm:flex-nowrap items-end gap-3">
        <Select
          label="Release Year"
          value={filters.year}
          onChange={(e) => onFilterChange({ year: e.target.value })}
          options={yearOptions}
          fullWidth={false}
          containerClassName="w-full sm:w-36"
        />

        {onSortChange && (
          <Select
            label="Sort Loaded"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            options={SORT_OPTIONS}
            fullWidth={false}
            containerClassName="w-full sm:w-40"
          />
        )}

        {/* View Mode Switcher */}
        {onViewModeChange && (
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-cloud-400/75">
              View
            </span>
            <div className="inline-flex items-center bg-graphite-300 border border-graphite-50 rounded-xl p-1 h-[42px]">
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                aria-label="Grid view"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-sunshine-400 text-graphite-400'
                    : 'text-cloud-400 hover:text-cloud-200'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('list')}
                aria-label="List view"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-sunshine-400 text-graphite-400'
                    : 'text-cloud-400 hover:text-cloud-200'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        )}

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="medium"
            onClick={onClearFilters}
            className="h-[42px] border border-graphite-50 shrink-0"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default memo(FilterBar);

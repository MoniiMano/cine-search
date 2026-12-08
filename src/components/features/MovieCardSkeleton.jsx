/**
 * MovieCardSkeleton Component
 * Loading skeleton matching MovieCard proportions
 */

import { memo } from 'react';
import { Skeleton } from '../ui';

const MovieCardSkeleton = () => {
  return (
    <div className="surface-card rounded-2xl overflow-hidden flex flex-col">
      <Skeleton variant="rectangular" height="auto" className="aspect-[2/3] w-full rounded-none" />
      <div className="p-4 space-y-2.5">
        <Skeleton variant="text" width="88%" height="18px" />
        <Skeleton variant="text" width="52%" height="14px" />
      </div>
    </div>
  );
};

export default memo(MovieCardSkeleton);

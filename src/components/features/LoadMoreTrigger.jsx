/**
 * LoadMoreTrigger Component
 * Infinite scroll trigger using Intersection Observer
 */

import { memo, useEffect } from 'react';
import { Spinner } from '../ui';
import { useIntersectionObserver } from '../../hooks';

const LoadMoreTrigger = ({ onLoadMore, loading, hasMore }) => {
  const { targetRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '200px',
  });

  useEffect(() => {
    if (isIntersecting && hasMore && !loading) {
      onLoadMore();
    }
  }, [isIntersecting, hasMore, loading, onLoadMore]);

  if (!hasMore) return null;

  return (
    <div ref={targetRef} className="flex justify-center py-8">
      {loading && <Spinner size="large" />}
    </div>
  );
};

export default memo(LoadMoreTrigger);

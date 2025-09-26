import { useEffect, useRef } from 'react';

export const useInfiniteScroll = ({
  containerRef,
  inView,
  hasNextPage,
  fetchNextPage,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  inView: boolean;
  hasNextPage?: boolean;
  fetchNextPage: () => Promise<unknown>;
}) => {
  const prevHeightRef = useRef(0);
  const fetchLockRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !inView || !hasNextPage || fetchLockRef.current) return;

    fetchLockRef.current = true;
    prevHeightRef.current = container.scrollHeight;

    fetchNextPage().finally(() => {
      requestAnimationFrame(() => {
        const diff = container.scrollHeight - prevHeightRef.current;
        if (diff > 0) container.scrollTop += diff;
        fetchLockRef.current = false;
      });
    });
  }, [inView, hasNextPage, containerRef, fetchNextPage]);
};

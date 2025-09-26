// hooks/use-scroll-to-bottom.ts
import { useEffect } from 'react';

export const useScrollToBottom = (
  containerRef: React.RefObject<HTMLElement | null>,
  deps: unknown[],
  options?: { smooth?: boolean; enabled?: boolean }
) => {
  const { smooth = true, enabled = true } = options ?? {};

  useEffect(() => {
    if (!enabled) return;

    const raf = requestAnimationFrame(() => {
      containerRef.current?.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto',
      });
    });

    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

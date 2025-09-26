import { useLayoutEffect, useState } from 'react';

export const useInitialScrollToBottom = (
  containerRef: React.RefObject<HTMLDivElement | null>,
  triggerDeps: unknown[],
  resetKey?: string | number // 👈 예: threadNo
) => {
  const [hasInitialized, setHasInitialized] = useState(false);

  // ✅ resetKey(threadNo)가 바뀌면 초기화 상태 리셋
  useLayoutEffect(() => {
    setHasInitialized(false);
  }, [resetKey]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (hasInitialized) return;
    if (!container) return;

    const id = requestAnimationFrame(() => {
      container.scrollTop = container.scrollHeight;
      setHasInitialized(true);
    });

    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, triggerDeps);

  return hasInitialized;
};

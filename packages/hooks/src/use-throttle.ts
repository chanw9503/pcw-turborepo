'use client';

import { useEffect, useMemo } from 'react';
import { throttle, ThrottleSettings } from 'lodash';

/**
 * Throttled callback hook
 *
 * @param fn 실행할 콜백
 * @param wait 지연 시간 (ms)
 * @param options lodash throttle 옵션 (leading/trailing)
 */
export function useThrottleCallback<T extends (...args: any[]) => void>(
  fn: T,
  wait = 1000,
  options: ThrottleSettings = { leading: true, trailing: false }
): T & { cancel: () => void; flush: () => void } {
  // stable identity 보장
  const throttled = useMemo(() => {
    return throttle(fn, wait, options);
  }, [fn, wait, options]);

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      throttled.cancel();
    };
  }, [throttled]);

  return throttled as unknown as T & { cancel: () => void; flush: () => void };
}

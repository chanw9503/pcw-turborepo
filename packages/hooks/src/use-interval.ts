"use client";

import { useEffect, useRef } from "react";

/**
 * 지정된 delay(ms) 간격으로 주어진 callback을 반복 실행하는 훅
 * @param callback 실행할 함수
 * @param delay 실행 간격 (ms) - null일 경우 반복 중단
 */
function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef<() => void>();

  // 최신 callback 참조 유지
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // delay가 바뀔 때마다 interval 등록/해제
  useEffect(() => {
    if (delay === null) return;

    const tick = () => savedCallback.current?.();
    const id = setInterval(tick, delay);

    return () => clearInterval(id);
  }, [delay]);
}

export default useInterval;

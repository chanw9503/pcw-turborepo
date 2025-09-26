// hooks/use-image-load-tracker.ts
import { useCallback, useEffect, useState } from 'react';

export const useImageLoadTracker = (imagesToLoad: number) => {
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    setLoadedCount(0); // 새로 이미지 리스트 바뀌면 초기화
  }, [imagesToLoad]);

  const onImageLoad = useCallback(() => {
    setLoadedCount((prev) => prev + 1);
  }, []);

  const allImagesLoaded = imagesToLoad === 0 || loadedCount >= imagesToLoad;

  return {
    onImageLoad,
    loadedCount,
    allImagesLoaded,
  };
};

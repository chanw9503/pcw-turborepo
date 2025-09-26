import { useInView } from 'react-intersection-observer';
import { useInfiniteScroll } from './use-infinite-scroll';
import { useInitialScrollToBottom } from './use-initial-scroll-to-bottom';
import { useScrollToBottom } from './use-scroll-to-bottom';

interface UseScrollOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
  hasNextPage?: boolean;
  messageLength?: number;
  scrollToBottomEnabled?: boolean;
  shouldInitScroll?: boolean;
  threadNo: string;
  fetchNextPage: () => Promise<unknown>;
}

const useScroll = ({
  containerRef,
  hasNextPage,
  messageLength,
  scrollToBottomEnabled = false,
  shouldInitScroll = false,
  threadNo = '',
  fetchNextPage,
}: UseScrollOptions) => {
  const { ref: topObserverRef, inView } = useInView({ threshold: 0 });

  const hasInitialized = useInitialScrollToBottom(
    containerRef,
    [shouldInitScroll],
    threadNo
  );

  useInfiniteScroll({
    containerRef,
    inView,
    hasNextPage,
    fetchNextPage,
  });

  useScrollToBottom(containerRef, [threadNo], {
    enabled: !!threadNo,
    smooth: false,
  });

  useScrollToBottom(containerRef, [messageLength], {
    enabled: scrollToBottomEnabled && hasInitialized,
  });

  return {
    topObserverRef,
    hasInitialized,
  };
};

export default useScroll;

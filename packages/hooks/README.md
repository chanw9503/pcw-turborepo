# @repo/hooks

> 재사용 가능한 React 훅 모음

## 📋 개요

이 패키지는 프로젝트 전반에서 사용되는 공통 React 훅을 제공합니다. 성능 최적화, 상태 관리, 이벤트 처리 등 다양한 용도의 훅을 포함합니다.

## 📦 설치

```bash
# 워크스페이스 내에서 자동으로 설치됨
# 외부 프로젝트에서 사용할 경우:
pnpm add @repo/hooks
```

## 🎯 제공 훅 목록

### ⏰ useDebounce
사용자 입력을 지연시켜 불필요한 API 호출을 방지합니다.

```tsx
import { useDebounce } from '@repo/hooks';

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // API 호출
      searchAPI(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  return (
    <input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="검색어를 입력하세요"
    />
  );
}
```

### 🎛️ useThrottle
함수 호출 빈도를 제한하여 성능을 최적화합니다.

```tsx
import { useThrottle } from '@repo/hooks';

function ScrollComponent() {
  const [scrollY, setScrollY] = useState(0);
  
  const throttledSetScrollY = useThrottle((y: number) => {
    setScrollY(y);
  }, 100);

  useEffect(() => {
    const handleScroll = () => {
      throttledSetScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [throttledSetScrollY]);

  return <div>현재 스크롤 위치: {scrollY}px</div>;
}
```

### 📱 useMediaQuery
미디어 쿼리를 감지하여 반응형 컴포넌트를 구현합니다.

```tsx
import { useMediaQuery } from '@repo/hooks';

function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)');
  const isDesktop = useMediaQuery('(min-width: 1025px)');

  return (
    <div>
      {isMobile && <div>모바일 레이아웃</div>}
      {isTablet && <div>태블릿 레이아웃</div>}
      {isDesktop && <div>데스크톱 레이아웃</div>}
    </div>
  );
}
```

### 🔄 useLoading
로딩 상태를 관리합니다.

```tsx
import { useLoading } from '@repo/hooks';

function DataComponent() {
  const { isLoading, startLoading, stopLoading } = useLoading();

  const fetchData = async () => {
    startLoading();
    try {
      const data = await api.getData();
      // 데이터 처리
    } finally {
      stopLoading();
    }
  };

  return (
    <div>
      <button onClick={fetchData} disabled={isLoading}>
        {isLoading ? '로딩 중...' : '데이터 불러오기'}
      </button>
    </div>
  );
}
```

### ⏲️ useInterval
인터벌을 관리합니다.

```tsx
import { useInterval } from '@repo/hooks';

function TimerComponent() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useInterval(() => {
    setCount(count + 1);
  }, isRunning ? 1000 : null);

  return (
    <div>
      <p>카운트: {count}</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? '일시정지' : '시작'}
      </button>
      <button onClick={() => setCount(0)}>리셋</button>
    </div>
  );
}
```

### 🔀 useFunnel
다단계 폼이나 위저드 인터페이스를 구현합니다.

```tsx
import { useFunnel } from '@repo/hooks';

function SignupFunnel() {
  const { Funnel, Step, setStep } = useFunnel(['step1', 'step2', 'step3']);

  return (
    <Funnel>
      <Step name="step1">
        <div>
          <h2>1단계: 기본 정보</h2>
          <button onClick={() => setStep('step2')}>다음</button>
        </div>
      </Step>
      <Step name="step2">
        <div>
          <h2>2단계: 추가 정보</h2>
          <button onClick={() => setStep('step1')}>이전</button>
          <button onClick={() => setStep('step3')}>다음</button>
        </div>
      </Step>
      <Step name="step3">
        <div>
          <h2>3단계: 완료</h2>
          <button onClick={() => setStep('step2')}>이전</button>
          <button>가입 완료</button>
        </div>
      </Step>
    </Funnel>
  );
}
```

### 📜 useScroll
스크롤 관련 기능을 제공합니다.

```tsx
import { useScroll } from '@repo/hooks';

function ScrollComponent() {
  const { scrollY, scrollDirection } = useScroll();

  return (
    <div>
      <p>스크롤 위치: {scrollY}px</p>
      <p>스크롤 방향: {scrollDirection}</p>
    </div>
  );
}
```

### 👁️ useInView
요소가 뷰포트에 들어왔는지 감지합니다.

```tsx
import { useInView } from '@repo/hooks';

function LazyComponent() {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  return (
    <div ref={ref}>
      {inView ? (
        <img src="image.jpg" alt="로딩된 이미지" />
      ) : (
        <div>로딩 중...</div>
      )}
    </div>
  );
}
```

## 🎯 사용 예시

### 검색 기능 구현
```tsx
import { useDebounce, useLoading } from '@repo/hooks';

function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const debouncedQuery = useDebounce(query, 300);
  const { isLoading, startLoading, stopLoading } = useLoading();

  useEffect(() => {
    if (debouncedQuery) {
      startLoading();
      searchAPI(debouncedQuery)
        .then(setResults)
        .finally(stopLoading);
    }
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="검색어를 입력하세요"
      />
      {isLoading && <div>검색 중...</div>}
      {results.map(result => (
        <div key={result.id}>{result.title}</div>
      ))}
    </div>
  );
}
```

### 무한 스크롤 구현
```tsx
import { useInView, useLoading } from '@repo/hooks';

function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const { isLoading, startLoading, stopLoading } = useLoading();
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasMore && !isLoading) {
      startLoading();
      loadMoreItems()
        .then(newItems => {
          setItems(prev => [...prev, ...newItems]);
          setHasMore(newItems.length > 0);
        })
        .finally(stopLoading);
    }
  }, [inView, hasMore, isLoading]);

  return (
    <div>
      {items.map(item => (
        <div key={item.id}>{item.content}</div>
      ))}
      {hasMore && <div ref={ref}>더 불러오는 중...</div>}
    </div>
  );
}
```

## 🛠 개발 가이드

### 새 훅 추가
1. `src/` 디렉토리에 훅 파일 생성
2. `src/index.ts`에 export 추가
3. TypeScript 타입 정의 포함
4. 테스트 케이스 작성 (권장)

### 훅 네이밍 규칙
- `use`로 시작
- camelCase 사용
- 기능을 명확히 표현하는 이름 사용

## 🧪 테스트

```bash
# 테스트 실행
pnpm test

# 테스트 감시 모드
pnpm test:watch
```

## 🤝 기여 방법

1. 새 훅 제안 또는 기존 훅 개선
2. TypeScript 타입 정의 포함
3. 사용 예시 문서화
4. 테스트 케이스 작성
5. 성능 최적화 고려
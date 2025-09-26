import { AxiosHttpClient } from '../core/axios-http-client';
import { authInterceptor } from '../interceptor/auth-interceptor';
import { captureInterceptor } from '../interceptor/capture-interceptor';
import { mapErrorInterceptor } from '../interceptor/map-error-interceptor';

export interface CreateHttpClientOptions {
  baseURL?: string;
  tokenHeaderName?: string;
  timeout?: number;
  getToken?: () => string | undefined;
  onRefreshToken?: () => Promise<string>;
  refreshStrategy?: 'interceptor' | 'callback';

  // ✅ 캡처 전용 옵션만 두기
  captureHandler?: (error: any, tags?: Record<string, string>) => void;
  captureTags?: Record<string, string>;
  captureSkip?: (error: any) => boolean;
}

export const createAxiosClient = ({
  baseURL = '/client',
  tokenHeaderName = 'X-Access-Token',
  timeout = 5000,
  getToken,
  onRefreshToken,
  refreshStrategy = 'callback',
  captureHandler,
  captureTags,
  captureSkip,
}: CreateHttpClientOptions) => {
  const requestInterceptors = [];

  const responseInterceptors = [];

  if (captureHandler) {
    responseInterceptors.push(
      captureInterceptor({
        capturer: captureHandler,
        tags: captureTags,
        skip: captureSkip,
      })
    );
  }

  // 항상 마지막엔 서버 에러 매핑 인터셉터
  responseInterceptors.push(mapErrorInterceptor());

  if (getToken) {
    requestInterceptors.push(
      authInterceptor({
        getToken,
        onRefreshToken: refreshStrategy === 'interceptor' ? onRefreshToken : undefined,
        tokenHeaderName,
        enableAutoRefresh: refreshStrategy === 'interceptor',
      })
    );
  }

  return new AxiosHttpClient({
    baseURL,
    timeout,
    tokenHeaderName,
    getToken,
    onRefreshToken: refreshStrategy === 'callback' ? onRefreshToken : undefined,
    interceptors: {
      request: requestInterceptors,
      response: responseInterceptors,
    },
  });
};

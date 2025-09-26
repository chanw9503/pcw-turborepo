import type { AxiosInstance } from 'axios';

interface AuthInterceptorOptions {
  getToken: () => string | undefined;
  onRefreshToken?: () => Promise<string>; // 선택적으로 변경
  tokenHeaderName?: string;
  enableAutoRefresh?: boolean; // 자동 갱신 활성화 여부
}

export const authInterceptor = ({
  getToken,
  onRefreshToken,
  tokenHeaderName = 'X-Access-Token',
  enableAutoRefresh = false,
}: AuthInterceptorOptions) => {
  return (instance: AxiosInstance) => {
    // Request 인터셉터: 토큰을 헤더에 자동 추가
    instance.interceptors.request.use((config) => {
      const token = getToken();
      if (token) {
        config.headers?.set?.(tokenHeaderName || 'X-Access-Token', token);
      }
      return config;
    });

    // Response 인터셉터: 401 에러 처리
    instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // 401 에러이고 아직 재시도하지 않은 경우
        if (error.response?.status === 401 && !originalRequest._retry) {
          // 자동 갱신이 활성화되고 onRefreshToken이 제공된 경우에만 인터셉터에서 처리
          if (enableAutoRefresh && onRefreshToken) {
            originalRequest._retry = true;
            try {
              // 토큰 갱신 시도
              const newToken = await onRefreshToken();

              // 새 토큰으로 헤더 설정
              originalRequest.headers[tokenHeaderName] = newToken;

              // 원본 요청 재시도
              return instance(originalRequest);
            } catch (refreshError) {
              // 토큰 갱신 실패 시 원본 401 에러를 그대로 전파
              console.error('❌ authInterceptor: Token refresh failed:', refreshError);
              throw error;
            }
          } else {
            console.log(
              '⏭️ authInterceptor: Auto refresh disabled, passing through to next interceptor'
            );
            // enableAutoRefresh가 false인 경우 401 에러를 다음 인터셉터로 전달
            // _retry 플래그를 설정하지 않음 (다음 인터셉터에서 처리할 수 있도록)
          }
        }

        // 401이 아니거나 이미 재시도한 경우, 또는 자동 갱신이 비활성화된 경우
        console.log('⏭️ authInterceptor: Passing error through');
        throw error;
      }
    );
  };
};

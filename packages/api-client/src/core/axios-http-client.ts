import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

import type { HttpClient, AxiosHttpClientOptions } from './types';

export class AxiosHttpClient implements HttpClient {
  private readonly instance: AxiosInstance;
  private readonly tokenHeaderName: string;
  private readonly getToken?: () => string | undefined;
  private readonly onRefreshToken?: () => Promise<string>;

  public constructor(options: AxiosHttpClientOptions) {
    this.tokenHeaderName = options.tokenHeaderName ?? 'X-Access-Token';
    this.getToken = options.getToken;
    this.onRefreshToken = options.onRefreshToken;

    this.instance = axios.create({
      baseURL: options.baseURL,
      timeout: options.timeout ?? 5000,
    });

    // 토큰 갱신 로직이 있는 경우 response 인터셉터 추가
    if (this.onRefreshToken) {
      this.setupTokenRefreshInterceptor();
    }

    if (options.interceptors && options.interceptors.request) {
      for (const functionCallback of options.interceptors.request) {
        functionCallback(this.instance);
      }
    }
    if (options.interceptors && options.interceptors.response) {
      for (const functionCallback of options.interceptors.response) {
        functionCallback(this.instance);
      }
    }
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.instance.get<T>(url, config).then((response) => response.data);
  }

  public async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    return this.instance.post<T>(url, data, config).then((response) => response.data);
  }

  public async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    return this.instance.put<T>(url, data, config).then((response) => response.data);
  }

  public async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    return this.instance.patch<T>(url, data, config).then((response) => response.data);
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.instance.delete<T>(url, config).then((response) => response.data);
  }

  private setupTokenRefreshInterceptor() {
    this.instance.interceptors.response.use(
      (response) => response,
      async (error) => {
        console.log('🚨 AxiosHttpClient interceptor triggered:', {
          status: error.response?.status,
          url: error.config?.url,
          hasOnRefreshToken: !!this.onRefreshToken,
          isRetry: !!error.config?._retry,
          skipTokenRefresh: !!error.config?._skipTokenRefresh,
        });

        const originalRequest = error.config;

        // 401 에러이고 아직 재시도하지 않은 경우
        // skipTokenRefresh 플래그가 있으면 토큰 갱신을 건너뜀
        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          !originalRequest._skipTokenRefresh &&
          this.onRefreshToken
        ) {
          originalRequest._retry = true;

          try {
            // 토큰 갱신 시도
            const newToken = await this.onRefreshToken();

            // 새 토큰으로 헤더 설정
            originalRequest.headers[this.tokenHeaderName] = newToken;

            // 원본 요청 재시도
            return this.instance(originalRequest);
          } catch (refreshError) {
            // 토큰 갱신 실패 시 원본 401 에러를 그대로 전파
            console.error('❌ AxiosHttpClient: Token refresh failed:', refreshError);
            throw error;
          }
        }

        if (error.response?.status === 401 && originalRequest._skipTokenRefresh) {
          console.log(
            '⏭️ AxiosHttpClient: Skipping token refresh (skipTokenRefresh flag)'
          );
        } else {
          console.log('⏭️ AxiosHttpClient: Passing error through');
        }
        throw error;
      }
    );
  }
}

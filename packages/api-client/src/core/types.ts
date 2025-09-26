import { AxiosError, AxiosInstance } from 'axios';

export interface HttpClient {
  get<T>(url: string, config?: unknown): Promise<T>;
  post<T>(url: string, data?: unknown, config?: unknown): Promise<T>;
  put<T>(url: string, data?: unknown, config?: unknown): Promise<T>;
  patch<T>(url: string, data?: unknown, config?: unknown): Promise<T>;
  delete<T>(url: string, config?: unknown): Promise<T>;
}

export interface AxiosHttpClientOptions {
  baseURL: string;
  timeout?: number;
  tokenHeaderName?: string;
  getToken?: () => string | undefined;
  onRefreshToken?: () => Promise<string>;
  interceptors?: {
    request?: ((instance: AxiosInstance) => void)[];
    response?: ((instance: AxiosInstance) => void)[];
  };
}

export type HttpErrorCapturer = (
  error: AxiosError,
  extra?: {
    feature?: string;
    layer?: 'server' | 'edge' | 'client';
    tags?: Record<string, string>;
    os?: string;
    errorPage?: string;
  }
) => void;

export interface ErrorInterceptorOptions {
  /** 5xx/예상불가 오류를 자동으로 Sentry에 캡처할지 여부 */
  autoCapture?: boolean;
  /** 실제 캡처 실행자 (앱 레이어에서 주입) */
  capturer?: HttpErrorCapturer;
  /** 자동 캡처 시 기본으로 붙일 태그/컨텍스트 */
  extra?: {
    feature?: string;
    layer?: 'server' | 'edge' | 'client';
    tags?: Record<string, string>;
    os?: string;
    errorPage?: string;
  };
  skip?(error: AxiosError): boolean;
}

export interface ErrorOriginResponse {
  statusCode?: string;
  errorCode: string;
  level?: string;
  ui?: string;
  title?: string;
  content?: string;
  bottom?: string;
}

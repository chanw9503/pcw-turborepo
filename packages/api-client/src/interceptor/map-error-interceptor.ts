// map-error-interceptor.ts
import type { AxiosInstance, AxiosError } from 'axios';
import { isAxiosError } from 'axios';
import { ErrorOriginResponse } from '../core/types';

export const mapErrorInterceptor = () => {
  return (instance: AxiosInstance) => {
    instance.interceptors.response.use(
      (res) => res,
      (error: unknown) => {
        if (!isAxiosError(error)) {
          return Promise.reject({
            status: undefined,
            title: undefined,
            message: String(error),
            raw: error,
          });
        }

        const httpStatus = error.response?.status;
        const body = (error.response?.data ?? {}) as Partial<ErrorOriginResponse>;

        const { statusCode, errorCode, level, ui, title, content, bottom } = body;

        // 클라이언트가 일관되게 쓸 수 있는 객체로 변환
        return Promise.reject({
          status: httpStatus, // HTTP status (예: 400, 500)
          statusCode, // 서버 비즈니스 상태 코드
          errorCode, // 비즈니스 에러 코드
          level, // 서버가 내려준 레벨
          ui, // 지면 이름
          title: title ?? error.message,
          message: content ?? title ?? error.message,
          bottom,
          raw: error, // 원본 AxiosError (필요시)
        });
      }
    );
  };
};

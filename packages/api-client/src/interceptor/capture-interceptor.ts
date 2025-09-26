import type { AxiosInstance, AxiosError } from 'axios';
import { isAxiosError } from 'axios';

type Capturer = (err: AxiosError, extra?: Record<string, string>) => void;

export const captureInterceptor = (
  opts: {
    capturer?: Capturer;
    skip?(err: AxiosError): boolean;
    tags?: Record<string, string>;
  } = {}
) => {
  const { capturer, skip = defaultSkip, tags } = opts;

  return (instance: AxiosInstance) => {
    instance.interceptors.response.use(
      (res) => res,
      (error) => {
        if (isAxiosError(error) && capturer && !skip(error)) {
          try {
            capturer(error, tags);
          } catch {}
        }
        return Promise.reject(error);
      }
    );
  };
};

function defaultSkip(err: AxiosError) {
  const http = err.response?.status ?? 0;
  if (http === 401) return true;
  if (http >= 400 && http < 500 && http !== 429) return true;
  const lvl = (err.response?.data as any)?.level?.toLowerCase?.();
  if (lvl === 'info' || lvl === 'warn' || lvl === 'warning') return true;
  return false;
}

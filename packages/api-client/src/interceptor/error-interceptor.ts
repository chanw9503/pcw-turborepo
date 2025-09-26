import type { AxiosInstance } from 'axios';

export const errorInterceptor = () => {
  return (instance: AxiosInstance) => {
    instance.interceptors.response.use(
      (res) => res,
      (error) => {
        const status = error.response?.status;
        const title = error.response?.data?.title;
        const message = error.response?.data?.message ?? error.message;
        return Promise.reject({ status, title, message, raw: error });
      }
    );
  };
};

import config from '~/config';

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
  pagination?: {
    total: number;
    page: number;
    pageSize: number;
  };
}

export const fetcher = async (url: string) => {
  const res = await fetch(`${config.apiBaseUrl}${url}`);
  const json = await res.json();
  return json;
};
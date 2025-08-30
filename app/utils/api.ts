import config from '~/config';

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export const fetcher = async (url: string) => {
  const res = await fetch(`${config.apiBaseUrl}${url}`);
  const json = await res.json();
  return json;
};
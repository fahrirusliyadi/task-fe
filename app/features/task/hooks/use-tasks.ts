import useSWR from 'swr';
import { type ApiResponse, fetcher } from '~/utils/api';

export const useTasks = () => {
  const { data, error, isLoading } = useSWR<ApiResponse<Task[]>>(
    '/api/tasks',
    fetcher
  );

  return {
    data: data?.data,
    error,
    isLoading,
  };
};

export const useTask = (id: number) => {
  const { data, error, isLoading } = useSWR<ApiResponse<Task>>(
    `/api/tasks/${id}`,
    fetcher
  );

  return {
    data: data?.data,
    error,
    isLoading,
  };
};

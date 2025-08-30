import useSWR from 'swr';
import { type ApiResponse, fetcher } from '~/utils/api';

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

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

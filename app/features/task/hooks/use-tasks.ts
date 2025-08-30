import useSWR from 'swr';
import { type ApiResponse, fetcher } from '~/utils/api';

export const useTasks = (params?: {
  status?: string;
  due_date?: string;
  page?: number;
  pageSize?: number;
}) => {
  const queryParams = new URLSearchParams();
  if (params?.status && params.status !== 'all') {
    queryParams.append('status', params.status);
  }
  if (params?.due_date) {
    queryParams.append('due_date', params.due_date);
  }
  if (params?.page) {
    queryParams.append('page', params.page.toString());
  }
  if (params?.pageSize) {
    queryParams.append('pageSize', params.pageSize.toString());
  }

  const url = `/api/tasks?${queryParams.toString()}`;
  const { data, error, isLoading } = useSWR<ApiResponse<Task[]>>(url, fetcher);

  return {
    data: data?.data,
    pagination: data?.pagination,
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

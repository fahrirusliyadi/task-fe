import useSWR from 'swr';
import { type ApiResponse, fetcher } from '~/utils/api';

/**
 * Custom hook to fetch tasks based on query parameters.
 * @param {Object} params - The query parameters for fetching tasks.
 * @param {string} [params.status] - The status of the tasks to fetch.
 * @param {string} [params.due_date] - The due date of the tasks to fetch.
 * @param {number} [params.page] - The page number for pagination.
 * @param {number} [params.pageSize] - The number of tasks per page.
 * @returns {Object} An object containing the tasks data, pagination info, error, and loading state.
 */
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

/**
 * Custom hook to fetch a single task by ID.
 * @param {number} id - The ID of the task to fetch.
 * @returns {Object} An object containing the task data, error, and loading state.
 */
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

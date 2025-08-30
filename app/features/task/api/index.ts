import config from '../../../config';
import { mutate } from 'swr';

export const createTask = async (taskData: Omit<Task, 'id'>) => {
  const response = await fetch(`${config.apiBaseUrl}/api/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });
  const data = await response.json();
  return data;
};

export const updateTask = async (
  taskId: number,
  taskData: Omit<Task, 'id'>
) => {
  const response = await fetch(`${config.apiBaseUrl}/api/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });
  const data = await response.json();
  return data;
};

export const deleteTask = async (id: number) => {
  const response = await fetch(`${config.apiBaseUrl}/api/tasks/${id}`, {
    method: 'DELETE',
  });
  const data = await response.json();
  await mutate('/api/tasks');
  return data;
};

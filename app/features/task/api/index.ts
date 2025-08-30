import config from '../../../config';
import { mutate } from 'swr';

/**
 * Creates a new task.
 * @param {Omit<Task, 'id'>} taskData - The task data to create.
 * @returns {Promise<any>} The created task data.
 */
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

/**
 * Updates an existing task.
 * @param {number} taskId - The ID of the task to update.
 * @param {Omit<Task, 'id'>} taskData - The updated task data.
 * @returns {Promise<any>} The updated task data.
 */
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

/**
 * Deletes a task.
 * @param {number} id - The ID of the task to delete.
 * @returns {Promise<any>} The deleted task data.
 */
export const deleteTask = async (id: number) => {
  const response = await fetch(`${config.apiBaseUrl}/api/tasks/${id}`, {
    method: 'DELETE',
  });
  const data = await response.json();
  await mutate('/api/tasks');
  return data;
};

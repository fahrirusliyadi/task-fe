import config from '../../../config';

export const createTask = async (taskData: { title: string; description: string; status: string; dueDate: string | null }) => {
  const response = await fetch(`${config.apiBaseUrl}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });
  const data = await response.json();
  return data;
};
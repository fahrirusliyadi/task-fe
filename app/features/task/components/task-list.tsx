import { deleteTask } from '../api';
import { useTasks } from '../hooks/use-tasks';
import { NavLink } from 'react-router';
import { mutate } from 'swr';

export const TaskList = () => {
  const { data, error, isLoading } = useTasks();

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        await mutate('/api/tasks');
        alert('Task deleted successfully');
      } catch (error) {
        console.warn(error);
        alert('Failed to delete task');
      }
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load</p>;

  return (
    <table className="w-full">
      <thead>
        <tr>
          <th className="text-left">Title</th>
          <th className="text-left">Status</th>
          <th className="text-left">Description</th>
          <th className="text-left">Due Date</th>
          <th className="text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data?.map((task) => (
          <tr className="border-t border-gray-300" key={task.id}>
            <td>{task.title}</td>
            <td>{task.status}</td>
            <td>{task.description}</td>
            <td>{task.due_date?.split('T')[0]}</td>
            <td className="space-x-2">
              <NavLink className="underline" to={`/tasks/${task.id}/edit`}>
                Edit
              </NavLink>
              <button
                className="underline"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

import { useTasks } from '../hooks/use-tasks';
import { NavLink } from 'react-router';

export const TaskList = () => {
  const { data, error, isLoading } = useTasks();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Status</th>
          <th>Description</th>
          <th>Due Date</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {data?.map((task) => (
          <tr key={task.id}>
            <td>{task.title}</td>
            <td>{task.status}</td>
            <td>{task.description}</td>
            <td>{task.due_date}</td>
            <td>
              <NavLink to={`/tasks/${task.id}/edit`}>Edit</NavLink>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

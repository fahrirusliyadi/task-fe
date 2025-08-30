import { NavLink, useParams } from 'react-router';
import { TaskForm } from '../components/task-form';
import { useTask } from '../hooks/use-tasks';

export default function Edit() {
  const { id } = useParams<{ id: string }>();
  const { data: task, isLoading } = useTask(Number(id));

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!task) {
    return <div>Task not found</div>;
  }
  return (
    <main className="space-y-4">
      <NavLink className="underline" to="/">
        Back
      </NavLink>
      <h1 className="text-2xl">Edit Task</h1>
      <TaskForm task={task} />
    </main>
  );
}

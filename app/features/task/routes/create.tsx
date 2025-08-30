import { TaskForm } from '../components/task-form';
import { NavLink } from 'react-router';

export default function Create() {
  return (
    <main className="space-y-8">
      <NavLink className="underline" to="/">
        Back
      </NavLink>
      <h1 className="text-2xl">Create Task</h1>
      <TaskForm />
    </main>
  );
}

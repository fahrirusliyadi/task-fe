import { TaskForm } from '../components/task-form';
import { NavLink } from 'react-router';

/**
 * Create route component for the task feature.
 * @module features/task/routes/create
 * @returns {JSX.Element} The rendered create route component.
 */
export default function Create() {
  /**
   * Renders the create route component.
   * @returns {JSX.Element} The rendered create route component.
   */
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

/**
 * Home route component for the task feature.
 * @module features/task/routes/index
 */
import type { Route } from './+types/home';
import { NavLink } from 'react-router';
import { TaskList } from '~/features/task/components/task-list';

/**
 * Meta function for the home route.
 * @param {Route.MetaArgs} args - The route meta arguments.
 * @returns {Array} An array of meta tags for the home route.
 */
export function meta({}: Route.MetaArgs) {
  return [
    { title: 'New React Router App' },
    { name: 'description', content: 'Home to React Router!' },
  ];
}

/**
 * Index component for the home route.
 * @returns {JSX.Element} The rendered home route component.
 */
export default function Index() {
  return (
    <main className="space-y-8">
      <div>
        <NavLink className="underline" to="/tasks/create">
          Create Task
        </NavLink>
      </div>
      <TaskList />
    </main>
  );
}

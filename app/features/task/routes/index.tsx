import type { Route } from './+types/home';
import { NavLink } from 'react-router';
import { TaskList } from '~/features/task/components/task-list';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'New React Router App' },
    { name: 'description', content: 'Home to React Router!' },
  ];
}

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

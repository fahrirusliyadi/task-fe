import { Outlet } from 'react-router';

export default function MainLayout() {
  return (
    <div className="container mx-auto my-8">
      <Outlet />
    </div>
  );
}

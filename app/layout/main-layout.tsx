import { Outlet } from 'react-router';

/**
 * MainLayout component for the application.
 * @module layout/main-layout
 * @returns {JSX.Element} The rendered main layout component.
 */
export default function MainLayout() {
  /**
   * Renders the main layout component.
   * @returns {JSX.Element} The rendered main layout component.
   */
  return (
    <div className="container mx-auto my-8">
      <Outlet />
    </div>
  );
}

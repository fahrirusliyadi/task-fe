/**
 * Route configuration for the application.
 * @module routes
 */
import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes';

/**
 * Default route configuration for the application.
 * @type {RouteConfig}
 */
export default [
  layout('layout/main-layout.tsx', [
    index('features/task/routes/index.tsx'),
    route('tasks/create', 'features/task/routes/create.tsx'),
    route('tasks/:id/edit', 'features/task/routes/edit.tsx'),
  ]),
] satisfies RouteConfig;

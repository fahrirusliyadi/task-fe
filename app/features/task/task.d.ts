/**
 * Interface for a task.
 * @module features/task/task.d
 */
interface Task {
  /**
   * Task ID.
   * @type {number}
   */
  id: number;

  /**
   * Task title.
   * @type {string}
   */
  title: string;

  /**
   * Task description.
   * @type {string}
   */
  description: string;

  /**
   * Task status.
   * @type {'pending' | 'in_progress' | 'completed'}
   */
  status: 'pending' | 'in_progress' | 'completed';

  /**
   * Task due date.
   * @type {string | null}
   */
  due_date: string | null;

  /**
   * Task creation date.
   * @type {string}
   */
  created_at: string;

  /**
   * Task update date.
   * @type {string}
   */
  updated_at: string;
}

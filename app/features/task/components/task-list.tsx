import { deleteTask } from '../api';
import { useTasks } from '../hooks/use-tasks';
import { NavLink } from 'react-router';
import { mutate } from 'swr';
import { useState } from 'react';

/**
 * TaskList component for displaying a list of tasks.
 * @module features/task/components/task-list
 * @returns {JSX.Element} The rendered task list component.
 */
export const TaskList = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDueDate, setSelectedDueDate] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { data, error, isLoading, pagination } = useTasks({
    status: selectedStatus,
    due_date: selectedDueDate === 'all' ? undefined : selectedDueDate,
    page: currentPage,
    pageSize: 10,
  });

  /**
   * Handles the deletion of a task.
   * @param {number} id - The ID of the task to delete.
   */
  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        await mutate('/api/tasks');
        alert('Task deleted successfully');
      } catch (error) {
        console.warn(error);
        alert('Failed to delete task');
      }
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load</p>;

  /**
   * Renders the task list component.
   * @returns {JSX.Element} The rendered task list component.
   */
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex gap-4">
          <label htmlFor="status-filter" className="text-nowrap">
            Filter by status:
          </label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="input"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="flex gap-4">
          <label htmlFor="due-date-filter" className="text-nowrap">
            Filter by due date:
          </label>
          <select
            id="due-date-filter"
            value={selectedDueDate}
            onChange={(e) => {
              setSelectedDueDate(e.target.value);
              setCurrentPage(1);
            }}
            className="input"
          >
            <option value="all">All</option>
            <option value="today">Today</option>
            <option value="tomorrow">Tomorrow</option>
            <option value="older">Older</option>
          </select>
        </div>
      </div>
      {data?.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <>
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">Title</th>
                <th className="text-left">Status</th>
                <th className="text-left">Description</th>
                <th className="text-left">Due Date</th>
                <th className="text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((task) => (
                <tr className="border-t border-gray-300" key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.status}</td>
                  <td>{task.description}</td>
                  <td>{task.due_date?.split('T')[0]}</td>
                  <td className="space-x-2">
                    <NavLink
                      className="underline"
                      to={`/tasks/${task.id}/edit`}
                    >
                      Edit
                    </NavLink>
                    <button
                      className="underline"
                      onClick={() => handleDelete(task.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pagination && (
            <div className="flex justify-between items-center mt-4">
              <div>
                Showing{' '}
                {pagination.page * pagination.pageSize -
                  pagination.pageSize +
                  1}{' '}
                to{' '}
                {Math.min(
                  pagination.page * pagination.pageSize,
                  pagination.total
                )}{' '}
                of {pagination.total} tasks
              </div>
              <div className="flex gap-2">
                {currentPage > 1 && (
                  <button
                    className="button--outline"
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                )}
                <span>
                  Page {currentPage} of{' '}
                  {Math.ceil(pagination.total / pagination.pageSize)}
                </span>
                {currentPage <
                  Math.ceil(pagination.total / pagination.pageSize) && (
                  <button
                    className="button--outline"
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

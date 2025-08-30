import { useForm } from 'react-hook-form';
import { createTask, updateTask } from '../api';
import { useNavigate } from 'react-router';
import { useState } from 'react';

interface TaskFormProps {
  task?: Task;
}

/**
 * TaskForm component for creating and updating tasks.
 * @module features/task/components/task-form
 * @param {TaskFormProps} props - The component props.
 * @param {Task} [props.task] - The task to edit.
 * @returns {JSX.Element} The rendered task form component.
 */
export const TaskForm = ({ task }: TaskFormProps) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  /**
   * Handles the form submission.
   * @param {any} data - The form data.
   */
  const onSubmit = async (data: any) => {
    try {
      setSubmitting(true);
      const response = task
        ? await updateTask(task.id, data)
        : await createTask(data);

      if (response.status === 'error') {
        if (response.errors) {
          response.errors.forEach((error: any) => {
            setError(error.path[0], { type: 'server', message: error.message });
          });
          return;
        }
        throw new Error(`Failed to ${task ? 'update' : 'submit'} task`);
      }

      alert(`Task ${task ? 'updated' : 'submitted'} successfully`);
      navigate('/');
    } catch (error) {
      console.warn(error);
      alert(`Error ${task ? 'updating' : 'submitting'} task`);
    } finally {
      setSubmitting(false);
    }
  };

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      status: task?.status || 'pending',
      due_date: task?.due_date?.split('T')[0] || '',
    },
  });

  /**
   * Renders the task form component.
   * @returns {JSX.Element} The rendered task form component.
   */
  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          {...register('title')}
          type="text"
          id="title"
          name="title"
          className="input"
        />
        {errors.title && <p className="input__error">{errors.title.message}</p>}
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea
          {...register('description')}
          id="description"
          name="description"
          rows={3}
          className="input"
        />
        {errors.description && (
          <p className="input__error">{errors.description.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="status">Status</label>
        <select
          {...register('status')}
          id="status"
          name="status"
          className="input"
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        {errors.status && (
          <p className="input__error">{errors.status.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="due_date">Due Date</label>
        <input
          {...register('due_date')}
          type="date"
          id="due_date"
          name="due_date"
          className="input"
        />
        {errors.due_date && (
          <p className="input__error">{errors.due_date.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="button"
        disabled={submitting}
      >
        {submitting ? 'Submitting...' : task ? 'Update' : 'Submit'}
      </button>
    </form>
  );
};

import { useForm } from 'react-hook-form';
import { createTask, updateTask } from '../api';
import { useNavigate } from 'react-router';

interface TaskFormProps {
  task?: Task;
}

export const TaskForm = ({ task }: TaskFormProps) => {
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const response = task ? await updateTask(task.id, data) : await createTask(data);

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
      console.error(`Error ${task ? 'updating' : 'submitting'} task:`, error);
      alert(`Error ${task ? 'updating' : 'submitting'} task`);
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

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          {...register('title')}
          type="text"
          id="title"
          name="title"
          className="mt-1 block w-full border border-gray-300 "
        />
        {errors.title && (
          <p className="text-red-500 text-xs italic">{errors.title.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea
          {...register('description')}
          id="description"
          name="description"
          rows={3}
          className="mt-1 block w-full border border-gray-300 "
        />
        {errors.description && (
          <p className="text-red-500 text-xs italic">
            {errors.description.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="status">Status</label>
        <select
          {...register('status')}
          id="status"
          name="status"
          className="mt-1 block w-full border border-gray-300 "
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        {errors.status && (
          <p className="text-red-500 text-xs italic">{errors.status.message}</p>
        )}
      </div>
      <div>
        <label htmlFor="due_date">Due Date</label>
        <input
          {...register('due_date')}
          type="date"
          id="due_date"
          name="due_date"
          className="mt-1 block w-full border border-gray-300 "
        />
        {errors.due_date && (
          <p className="text-red-500 text-xs italic">
            {errors.due_date.message}
          </p>
        )}
      </div>
      <button type="submit" className="bg-blue-500 text-white px-2">
        {task ? 'Update' : 'Submit'}
      </button>
    </form>
  );
};

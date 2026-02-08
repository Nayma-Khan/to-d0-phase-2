// frontend/src/components/feature/CreateTaskForm.tsx
import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface CreateTaskFormProps {
  onCreate: (title: string) => Promise<void>;
  isLoading: boolean;
}

const CreateTaskForm: React.FC<CreateTaskFormProps> = ({ onCreate, isLoading }) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError("Task title cannot be empty.");
      return;
    }
    try {
      await onCreate(title);
      setTitle(''); // Clear input on success
    } catch (err: any) {
      setError(err.message || 'Failed to create task');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2 p-4 bg-white shadow rounded-lg mb-4">
      <Input
        id="new-task-title"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-grow"
        disabled={isLoading}
      />
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Adding...' : 'Add Task'}
      </Button>
      {error && <p className="text-red-500 text-sm ml-2">{error}</p>}
    </form>
  );
};

export default CreateTaskForm;

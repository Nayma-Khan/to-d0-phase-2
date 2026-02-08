// frontend/src/components/feature/EditTaskModal.tsx
import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskId: string, title: string, isCompleted: boolean) => Promise<void>;
  task?: {
    id: string;
    title: string;
    is_completed: boolean;
  };
  isLoading: boolean;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, onClose, onSave, task, isLoading }) => {
  const [title, setTitle] = useState(task?.title || '');
  const [isCompleted, setIsCompleted] = useState(task?.is_completed || false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setIsCompleted(task.is_completed);
    }
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError("Task title cannot be empty.");
      return;
    }
    if (!task?.id) {
      setError("Task ID is missing.");
      return;
    }
    try {
      await onSave(task.id, title, isCompleted);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save task');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Task">
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="edit-task-title"
          label="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={isLoading}
        />
        <div className="flex items-center">
          <input
            id="edit-task-completed"
            type="checkbox"
            checked={isCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
            className="form-checkbox h-4 w-4 text-blue-600"
            disabled={isLoading}
          />
          <label htmlFor="edit-task-completed" className="ml-2 block text-sm text-gray-900">
            Completed
          </label>
        </div>
        <div className="flex justify-end space-x-2">
          <Button type="button" onClick={onClose} className="bg-gray-300 hover:bg-gray-400 text-gray-800">
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditTaskModal;

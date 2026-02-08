// frontend/src/components/feature/TaskCard.tsx
import React from 'react';
import Button from '../ui/Button';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    is_completed: boolean;
  };
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string, isCompleted: boolean) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white shadow rounded-lg mb-3">
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={task.is_completed}
          onChange={() => onToggleComplete(task.id, !task.is_completed)}
          className="form-checkbox h-5 w-5 text-blue-600"
        />
        <span className={`ml-3 text-lg ${task.is_completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
          {task.title}
        </span>
      </div>
      <div className="flex space-x-2">
        <Button onClick={() => onEdit(task.id)} className="bg-yellow-500 hover:bg-yellow-600 text-sm">
          Edit
        </Button>
        <Button onClick={() => onDelete(task.id)} className="bg-red-500 hover:bg-red-600 text-sm">
          Delete
        </Button>
      </div>
    </div>
  );
};

export default TaskCard;

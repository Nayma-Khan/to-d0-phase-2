// frontend/src/app/(app)/dashboard/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { fetchTasks, createTask, updateTask, deleteTask } from '@/lib/api';
import TaskCard from '@/components/feature/TaskCard';
import CreateTaskForm from '@/components/feature/CreateTaskForm';
import EditTaskModal from '@/components/feature/EditTaskModal';
import Button from '@/components/ui/Button';

interface Task {
  id: string;
  title: string;
  is_completed: boolean;
}

const DashboardPage: React.FC = () => {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | undefined>(undefined);

  const loadTasks = async () => {
    setLoadingTasks(true);
    setError(null);
    try {
      const fetchedTasks = await fetchTasks();
      setTasks(fetchedTasks);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoadingTasks(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      loadTasks();
    }
  }, [isAuthenticated, authLoading]);

  const handleCreateTask = async (title: string) => {
    try {
      await createTask(title);
      await loadTasks(); // Reload tasks after creating
    } catch (err: any) {
      setError(err.message || 'Failed to create task');
      throw err; // Re-throw for form to handle
    }
  };

  const handleEditTask = (taskId: string) => {
    const taskToEdit = tasks.find(task => task.id === taskId);
    setCurrentTask(taskToEdit);
    setIsEditModalOpen(true);
  };

  const handleSaveEditedTask = async (taskId: string, title: string, isCompleted: boolean) => {
    try {
      await updateTask(taskId, title, isCompleted);
      await loadTasks(); // Reload tasks after updating
    } catch (err: any) {
      setError(err.message || 'Failed to update task');
      throw err;
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(taskId);
        await loadTasks(); // Reload tasks after deleting
      } catch (err: any) {
        setError(err.message || 'Failed to delete task');
      }
    }
  };

  const handleToggleComplete = async (taskId: string, isCompleted: boolean) => {
    try {
      const taskToUpdate = tasks.find(task => task.id === taskId);
      if (taskToUpdate) {
        await updateTask(taskId, taskToUpdate.title, isCompleted);
        await loadTasks();
      }
    } catch (err: any) {
      setError(err.message || 'Failed to toggle task status');
    }
  };

  if (authLoading || loadingTasks) {
    return (
      <div className="flex items-center justify-center min-h-screen-nav"> {/* min-h-screen minus navbar height */}
        <p className="text-gray-600 text-lg">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Tasks</h1>

      <CreateTaskForm onCreate={handleCreateTask} isLoading={loadingTasks} />

      {tasks.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">You have no tasks yet. Go ahead and create one!</p>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      )}

      {isEditModalOpen && currentTask && (
        <EditTaskModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveEditedTask}
          task={currentTask}
          isLoading={loadingTasks}
        />
      )}
    </div>
  );
};

export default DashboardPage;

// frontend/src/lib/api.ts
// This file will contain functions to interact with the backend API

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';

interface UserCredentials {
  email: string;
  password: string;
}

interface UserResponse {
  id: string;
  email: string;
  name?: string;
}

// Helper for API calls
async function apiCall<T>(
  endpoint: string,
  method: string,
  data?: any
): Promise<T> {
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      // No manual JWT handling here, rely on HttpOnly cookies
    },
    body: data ? JSON.stringify(data) : undefined,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    // Handle 401 Unauthorized globally if needed, for example by redirecting to login
    if (response.status === 401) {
      // In a real app, this might trigger a global logout state
      // For now, re-throw to allow component-level handling
    }
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }

  // Handle 204 No Content for DELETE operations
  if (response.status === 204) {
    return {} as T;
  }

  return response.json() as Promise<T>;
}

export const signupUser = async ({ email, password }: UserCredentials): Promise<UserResponse> => {
  return apiCall<UserResponse>('/signup', 'POST', { email, password });
};

export const loginUser = async ({ email, password }: UserCredentials): Promise<UserResponse> => {
  return apiCall<UserResponse>('/login', 'POST', { email, password });
};

export const logoutUser = async (): Promise<void> => {
  return apiCall<void>('/logout', 'POST');
};

export const fetchCurrentUser = async (): Promise<UserResponse> => {
  return apiCall<UserResponse>('/me', 'GET');
};

// Task-related API functions will be added here later
export const fetchTasks = async (): Promise<any[]> => {
  return apiCall<any[]>('/tasks', 'GET');
};

export const createTask = async (title: string): Promise<any> => {
  return apiCall<any>('/tasks', 'POST', { title });
};

export const updateTask = async (taskId: string, title: string, isCompleted: boolean): Promise<any> => {
  return apiCall<any>(`/tasks/${taskId}`, 'PUT', { title, is_completed: isCompleted });
};

export const deleteTask = async (taskId: string): Promise<void> => {
  return apiCall<void>(`/tasks/${taskId}`, 'DELETE');
};

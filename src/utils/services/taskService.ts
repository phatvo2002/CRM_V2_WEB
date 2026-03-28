import api from '@/utils/api';
import { Task, ApiResponse } from '@/types';

export const taskService = {
  getAll: async (): Promise<ApiResponse<Task[]>> => {
    try {
      const response = await api.get('/tasks');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id: string): Promise<ApiResponse<Task>> => {
    try {
      const response = await api.get(`/tasks/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (data: Omit<Task, 'id' | 'createdAt'>): Promise<ApiResponse<Task>> => {
    try {
      const response = await api.post('/tasks', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id: string, data: Partial<Task>): Promise<ApiResponse<Task>> => {
    try {
      const response = await api.put(`/tasks/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    try {
      const response = await api.delete(`/tasks/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getByAssignee: async (assigneeId: string): Promise<ApiResponse<Task[]>> => {
    try {
      const response = await api.get(`/tasks?assignee=${assigneeId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getByStatus: async (status: string): Promise<ApiResponse<Task[]>> => {
    try {
      const response = await api.get(`/tasks?status=${status}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

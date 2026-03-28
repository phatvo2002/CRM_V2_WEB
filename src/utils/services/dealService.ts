import api from '@/utils/api';
import { Deal, ApiResponse } from '@/types';

export const dealService = {
  getAll: async (): Promise<ApiResponse<Deal[]>> => {
    try {
      const response = await api.get('/deals');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id: string): Promise<ApiResponse<Deal>> => {
    try {
      const response = await api.get(`/deals/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (data: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Deal>> => {
    try {
      const response = await api.post('/deals', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id: string, data: Partial<Deal>): Promise<ApiResponse<Deal>> => {
    try {
      const response = await api.put(`/deals/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    try {
      const response = await api.delete(`/deals/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getByStage: async (stage: string): Promise<ApiResponse<Deal[]>> => {
    try {
      const response = await api.get(`/deals?stage=${stage}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

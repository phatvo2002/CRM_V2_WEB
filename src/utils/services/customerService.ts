import api from '@/utils/api';
import { Customer, ApiResponse } from '@/types';

export const customerService = {
  getAll: async (): Promise<ApiResponse<Customer[]>> => {
    try {
      const response = await api.get('/customers');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getById: async (id: string): Promise<ApiResponse<Customer>> => {
    try {
      const response = await api.get(`/customers/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Customer>> => {
    try {
      const response = await api.post('/customers', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id: string, data: Partial<Customer>): Promise<ApiResponse<Customer>> => {
    try {
      const response = await api.put(`/customers/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    try {
      const response = await api.delete(`/customers/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

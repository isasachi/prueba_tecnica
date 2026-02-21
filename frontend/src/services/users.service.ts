import api from './api';
import type { User } from '../types';

export interface DashboardData {
  statusCode: number;
  message: string;
  data: {
    userId: number;
    rol: number;
  };
}

export interface UsersListResponse {
  statusCode: number;
  message: string;
  data: User[];
}

export const usersService = {
  async getDashboard(): Promise<DashboardData> {
    const response = await api.get('/dashboard');
    return response.data;
  },

  async getAllUsers(): Promise<UsersListResponse> {
    const response = await api.get('/dashboard/users');
    return response.data;
  },
};

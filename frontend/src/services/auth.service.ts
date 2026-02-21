import api from './api';
import type { SignupData, SigninData, AuthResponse, User } from '../types';

export const authService = {
  async signup(data: SignupData): Promise<{ statusCode: number; message: string; data: User }> {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  async signin(data: SigninData): Promise<AuthResponse> {
    const response = await api.post('/auth/signin', data);
    return response.data;
  },
};

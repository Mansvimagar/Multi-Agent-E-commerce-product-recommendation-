import { apiClient } from './apiClient';
import { User } from '@/types';

interface SignUpRequest {
  email: string;
  password: string;
  name: string;
  role: 'USER' | 'OWNER';
}

interface SignInRequest {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  async signUp(data: SignUpRequest): Promise<AuthResponse> {
    const response = await apiClient.instance.post('/auth/sign-up', data);
    return response.data;
  },

  async signIn(data: SignInRequest): Promise<AuthResponse> {
    const response = await apiClient.instance.post('/auth/sign-in', data);
    return response.data;
  },

  async signOut(): Promise<void> {
    await apiClient.instance.post('/auth/sign-out');
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.instance.get('/auth/me');
    return response.data;
  },
};

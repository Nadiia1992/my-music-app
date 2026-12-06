import { apiClient } from './axiosInstance';
import type { UserDto } from '../types/models';

export const usersApi = {
  getAll: async (): Promise<UserDto[]> => {
    const { data } = await apiClient.get<UserDto[]>('/User');
    return data;
  },

  getById: async (id: number): Promise<UserDto> => {
    const { data } = await apiClient.get<UserDto>(`/User/${id}`);
    return data;
  },

  create: async (user: UserDto): Promise<UserDto> => {
    const { data } = await apiClient.post<UserDto>('/User', user);
    return data;
  },

  update: async (id: number, user: UserDto): Promise<void> => {
    await apiClient.put(`/User/${id}`, user);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/User/${id}`);
  },
};
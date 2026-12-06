import { apiClient } from './axiosInstance';
import type { GenreDto } from '../types/models';

export const genresApi = {
  getAll: async (): Promise<GenreDto[]> => {
    const { data } = await apiClient.get<GenreDto[]>('/Genre');
    return data;
  },

  getById: async (id: number): Promise<GenreDto> => {
    const { data } = await apiClient.get<GenreDto>(`/Genre/${id}`);
    return data;
  },

  create: async (genre: GenreDto): Promise<GenreDto> => {
    const { data } = await apiClient.post<GenreDto>('/Genre', genre);
    return data;
  },

  update: async (id: number, genre: GenreDto): Promise<void> => {
    await apiClient.put(`/Genre/${id}`, genre);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/Genre/${id}`);
  },
};
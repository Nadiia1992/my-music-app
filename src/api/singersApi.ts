import { apiClient } from './axiosInstance';
import type { SingerDto } from '../types/models';

export const singersApi = {
  getAll: async (): Promise<SingerDto[]> => {
    const { data } = await apiClient.get<SingerDto[]>('/Singer');
    return data;
  },

  getById: async (id: number): Promise<SingerDto> => {
    const { data } = await apiClient.get<SingerDto>(`/Singer/${id}`);
    return data;
  },

  create: async (singer: SingerDto): Promise<SingerDto> => {
    const { data } = await apiClient.post<SingerDto>('/Singer', singer);
    return data;
  },

  update: async (id: number, singer: SingerDto): Promise<void> => {
    await apiClient.put(`/Singer/${id}`, singer);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/Singer/${id}`);
  },

 uploadImage: async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('posterFile', file);

  const { data } = await apiClient.post<{ image: string }>(
    '/Singer/upload',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return data.image;
},
};
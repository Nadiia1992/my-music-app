import { apiClient } from './axiosInstance';
import type { SongDto } from '../types/models';

export const songsApi = {
  getAll: async (): Promise<SongDto[]> => {
    const { data } = await apiClient.get<SongDto[]>('/Song');
    return data;
  },

  getById: async (id: number): Promise<SongDto> => {
    const { data } = await apiClient.get<SongDto>(`/Song/${id}`);
    return data;
  },

  create: async (song: SongDto): Promise<SongDto> => {
    const { data } = await apiClient.post<SongDto>('/Song', song);
    return data;
  },

  update: async (id: number, song: SongDto): Promise<void> => {
    await apiClient.put(`/Song/${id}`, song);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/Song/${id}`);
  },

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await apiClient.post<{ path: string }>(
        '/Song/uploadFoto',
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    );

    return data.path;
},

uploadAudio: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await apiClient.post<{ path: string }>(
        '/Song/uploadAudio',
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    );

    return data.path;
},
};
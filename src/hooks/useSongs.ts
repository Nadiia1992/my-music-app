import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { songsApi } from '../api/songsApi';
import type { SongDto } from '../types/models';

export const SONGS_QUERY_KEY = ['songs'] as const;

export const useSongs = () => {
  return useQuery({
    queryKey: SONGS_QUERY_KEY,
    queryFn: songsApi.getAll,
  });
};

export const useSong = (id?: number) => {
  return useQuery({
    queryKey: [...SONGS_QUERY_KEY, id],
    queryFn: () => songsApi.getById(id!),
    enabled: Boolean(id),
  });
};

export const useSaveSong = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (song: SongDto): Promise<SongDto> => {
      if (song.id === 0) {
        return await songsApi.create(song);
      }
      await songsApi.update(song.id, song);
      return song;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SONGS_QUERY_KEY });
    },
  });
};

export const useDeleteSong = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => await songsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SONGS_QUERY_KEY });
    },
  });
};
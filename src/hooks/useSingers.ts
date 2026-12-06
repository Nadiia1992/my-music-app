import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { singersApi } from '../api/singersApi';
import type { SingerDto } from '../types/models';

export const SINGERS_QUERY_KEY = ['singers'] as const;

export const useSingers = () => {
  return useQuery({
    queryKey: SINGERS_QUERY_KEY,
    queryFn: singersApi.getAll,
  });
};

export const useSinger = (id?: number) => {
  return useQuery({
    queryKey: [...SINGERS_QUERY_KEY, id],
    queryFn: () => singersApi.getById(id!),
    enabled: Boolean(id),
  });
};

export const useSaveSinger = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (singer: SingerDto): Promise<SingerDto> => {
      if (singer.id === 0) {
        return await singersApi.create(singer);
      }
      await singersApi.update(singer.id, singer);
      return singer;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SINGERS_QUERY_KEY });
    },
  });
};

export const useDeleteSinger = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => await singersApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SINGERS_QUERY_KEY });
    },
  });
};
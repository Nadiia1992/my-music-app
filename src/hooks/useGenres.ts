import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { genresApi } from '../api/genresApi';
import type { GenreDto } from '../types/models';

export const GENRES_QUERY_KEY = ['genres'] as const;

export const useGenres = () => {
  return useQuery({
    queryKey: GENRES_QUERY_KEY,
    queryFn: genresApi.getAll,
  });
};

export const useGenre = (id?: number) => {
  return useQuery({
    queryKey: [...GENRES_QUERY_KEY, id],
    queryFn: () => genresApi.getById(id!),
    enabled: Boolean(id),
  });
};

export const useSaveGenre = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (genre: GenreDto): Promise<GenreDto> => {
      if (genre.id === 0) {
        return await genresApi.create(genre);
      }
      await genresApi.update(genre.id, genre);
      return genre;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GENRES_QUERY_KEY });
    },
  });
};

export const useDeleteGenre = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => await genresApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GENRES_QUERY_KEY });
    },
  });
};
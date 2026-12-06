import '../../components/Nav/Nav.css';
import React from 'react';
import { useGenres, useDeleteGenre } from '../../hooks/useGenres';
import type { ViewState } from '../../types/models';

interface GenresListProps {
  onNavigate: (view: ViewState) => void;
}

export const GenresList: React.FC<GenresListProps> = ({ onNavigate }) => {
  const { data: genres, isLoading, isError, error } = useGenres();
  const deleteGenreMutation = useDeleteGenre();

  const handleDelete = (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цей жанр?')) return;

    deleteGenreMutation.mutate(id, {
      onError: () => alert('Помилка при видаленні жанру'),
    });
  };

  if (isLoading) return <p>Завантаження...</p>;
  if (isError) return <p className="error-text">Помилка: {error.message}</p>;

  return (
    <div>
      <h2>Список жанрів</h2>
      <button
        type="button"
        className="mb-1"
        onClick={() => onNavigate({ name: 'genre-form' })}
      >
        + Додати жанр
      </button>

      <table>
        <thead>
          <tr>
            <th>Назва</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {genres?.map((genre) => (
            <tr key={genre.id}>
              <td>{genre.genre}</td>

              <td className="action-buttons">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'genre-form', id: genre.id })
                  }
                >
                  Редагувати
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  disabled={deleteGenreMutation.isPending}
                  onClick={() => handleDelete(genre.id)}
                >
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
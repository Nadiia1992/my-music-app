import React, { useState, useEffect } from 'react';
import { useGenre, useSaveGenre } from '../../hooks/useGenres';
import type { ViewState } from '../../types/models';

interface GenreFormProps {
  genreId?: number;
  onNavigate: (view: ViewState) => void;
}

export const GenreForm: React.FC<GenreFormProps> = ({
  genreId,
  onNavigate,
}) => {
  const {
    data: existingGenre,
    isLoading: isGenreLoading,
    isError: isGenreError,
    error: genreError,
  } = useGenre(genreId);


  const saveGenreMutation = useSaveGenre();

  const [name, setName] = useState('');


  useEffect(() => {
    if (existingGenre) {
      setName(existingGenre.genre);
    }
  }, [existingGenre]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    saveGenreMutation.mutate(
      {
        id: genreId ?? 0,
        genre: name,
      },
      {
        onSuccess: () => onNavigate({ name: 'genres' }),
        onError: () => alert('Помилка при збереженні жанру'),
      }
    );
  };

  if ((genreId && isGenreLoading) || isGenreLoading) {
    return <p>Завантаження...</p>;
  }

  if (isGenreError) {
    return <p className="error-text">Помилка: {genreError.message}</p>;
  }

  return (
    <div>
      <h2>{genreId ? 'Редагувати' : 'Додати'} жанр</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="genreName">Ім'я жанру:</label>
          <input
            id="genreName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>


        <div className="action-buttons">
          <button type="submit" disabled={saveGenreMutation.isPending}>
            {saveGenreMutation.isPending ? 'Збереження...' : 'Зберегти'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate({ name: 'genres' })}
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
};
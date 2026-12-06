import React, { useState } from 'react';
import '../../components/Nav/Nav.css';
import { useSingers, useDeleteSinger } from '../../hooks/useSingers';
import type { ViewState } from '../../types/models';
import { SearchPlugin } from '../../components/SearchPlugin';

interface SingersListProps {
  onNavigate: (view: ViewState) => void;
}

export const SingersList: React.FC<SingersListProps> = ({ onNavigate }) => {
  const { data: singers, isLoading, isError, error } = useSingers();
  const deleteSingerMutation = useDeleteSinger();

    const [search, setSearch] = useState('');

  const handleDelete = (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цього виконавця?')) {
      return;
    }

    deleteSingerMutation.mutate(id, {
      onError: () => alert('Помилка при видаленні виконавця'),
    });
  };

  if (isLoading) return <p>Завантаження...</p>;

  if (isError) {
    return <p className="error-text">Помилка: {error.message}</p>;
  }

         const filteredSingers = singers?.filter((singer) =>
        `${singer.singer}`
            .toLowerCase()
            .includes(search)
    );

  return (
    <div>
      <h2>Список виконавців</h2>
      <SearchPlugin onFilter={setSearch} />

      <button
        type="button"
        className="mb-1"
        onClick={() => onNavigate({ name: 'singer-form' })}
      >
        + Додати виконавця
      </button>

      <table>
        <thead>
          <tr>
            <th>Фото</th>
            <th>Ім'я виконавця</th>
            <th>Дії</th>
          </tr>
        </thead>

        <tbody>
          {filteredSingers?.map((singer) => (
            <tr key={singer.id}>
              <td>
                {singer.image && (
                  <img
                    src={`https://localhost:7182${singer.image}`}
                    alt={singer.singer}
                    className="singer-thumbnail"
                  />
                )}
              </td>

              <td>{singer.singer}</td>

              <td className="action-buttons">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'singer-form', id: singer.id })
                  }
                >
                  Редагувати
                </button>

                <button
                  type="button"
                  className="btn-danger"
                  disabled={deleteSingerMutation.isPending}
                  onClick={() => handleDelete(singer.id)}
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

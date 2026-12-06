import React, { useState } from 'react';
import '../../components/Nav/Nav.css';
import { useSongs, useDeleteSong } from '../../hooks/useSongs';
import type { ViewState } from '../../types/models';
import { SearchPlugin } from '../../components/SearchPlugin';

interface SongsListProps {
    onNavigate: (view: ViewState) => void;
}

export const SongsList: React.FC<SongsListProps> = ({ onNavigate }) => {
    const { data: songs, isLoading, isError, error } = useSongs();
    const deleteSongMutation = useDeleteSong();

    const [search, setSearch] = useState('');

    const handleDelete = (id: number) => {
        if (!window.confirm('Ви впевнені, що хочете видалити цю пісню?')) {
            return;
        }

        deleteSongMutation.mutate(id, {
            onError: () => alert('Помилка при видаленні пісні'),
        });
    };

    if (isLoading) return <p>Завантаження...</p>;

    if (isError) {
        return <p className="error-text">Помилка: {error.message}</p>;
    }

       const filteredSongs = songs?.filter((song) =>
        `${song.nameOfSong} ${song.singer} ${song.genre}`
            .toLowerCase()
            .includes(search)
    );

    return (
        <div>
            <h2>Список пісень</h2>
            <SearchPlugin onFilter={setSearch} />

            <button
                type="button"
                className="mb-1"
                onClick={() => onNavigate({ name: 'song-form' })}
            >
                + Додати пісню
            </button>

            <table>
                <thead>
                    <tr>
                        <th>Фото</th>
                        <th>Назва пісні</th>
                        <th>Виконавець</th>
                        <th>Жанр</th>
                        <th>Аудіо</th>
                        <th>Дії</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredSongs?.map((song) => (
                        <tr key={song.id}>
                            <td>
                                {song.foto && (
                                    <img
                                        src={`https://localhost:7182${song.foto}`}
                                        alt={song.nameOfSong}
                                        className="singer-thumbnail"
                                    />
                                )}
                            </td>

                            <td>{song.nameOfSong}</td>

                            <td>{song.singer}</td>
                            <td>{song.genre}</td>

                            <td>
                                {song.audioPath ? (
                                    <audio controls preload="none" style={{ maxWidth: '220px' }}>
                                        <source
                                            src={`https://localhost:7182${song.audioPath}`}
                                        
                                        />
                                        Ваш браузер не підтримує аудіо.
                                    </audio>
                                ) : (
                                    <span>Аудіо відсутнє</span>
                                )}
                            </td>

                            <td className="action-buttons">
                                <button
                                    type="button"
                                    onClick={() =>
                                        onNavigate({ name: 'song-form', id: song.id })
                                    }
                                >
                                    Редагувати
                                </button>

                                <button
                                    type="button"
                                    className="btn-danger"
                                    disabled={deleteSongMutation.isPending}
                                    onClick={() => handleDelete(song.id)}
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

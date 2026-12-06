
import React, { useState, useEffect } from 'react';
import { useSong, useSaveSong } from '../../hooks/useSongs';
import { songsApi } from '../../api/songsApi';
import type { ViewState } from '../../types/models';
import { useSingers } from '../../hooks/useSingers';
import { useGenres } from '../../hooks/useGenres';


interface SongFormProps {
    songId?: number;
    onNavigate: (view: ViewState) => void;
}

export const SongForm: React.FC<SongFormProps> = ({
    songId,
    onNavigate,
}) => {
    const {
        data: existingSong,
        isLoading: isSongLoading,
        isError: isSongError,
        error: songError,
    } = useSong(songId);

    const { data: singers, isLoading: isSingersLoading } = useSingers();
    const { data: genres, isLoading: isGenresLoading } = useGenres();

    const saveSongMutation = useSaveSong();

    const [name, setName] = useState('');
    const [singerId, setSingerId] = useState('');
    const [genreId, setGenreId] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);



    useEffect(() => {
        if (existingSong) {
            setName(existingSong.nameOfSong);
            setSingerId(existingSong.singersId?.toString() ?? '');
            setGenreId(existingSong.genreId?.toString() ?? '');
        }
    }, [existingSong]);

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setIsUploading(true);

        try {
            let imagePath = existingSong?.foto ?? '';
            let audioPath = existingSong?.audioPath ?? '';

            if (imageFile) {
                imagePath = await songsApi.uploadImage(imageFile);
            }

            if (audioFile) {
                audioPath = await songsApi.uploadAudio(audioFile);
            }

            saveSongMutation.mutate(
                {
                    id: songId ?? 0,
                    nameOfSong: name,
                    foto: imagePath,
                    audioPath: audioPath,
                    isAccepted: existingSong?.isAccepted ?? false,
                    userId: existingSong?.userId ?? 1,
                    singersId: singerId ? Number(singerId) : null,
                    genreId: genreId ? Number(genreId) : null,

                },
                {
                    onSuccess: () => onNavigate({ name: 'songs' }),
                    onError: () => alert('Помилка при збереженні пісні'),
                }
            );
        } catch (error) {
            console.error(error);
            alert('Помилка при завантаженні файлів або збереженні пісні');
        } finally {
            setIsUploading(false);
        }
    };

    if (
        (songId && isSongLoading) ||
        isSingersLoading ||
        isGenresLoading
    ) {
        return <p>Завантаження...</p>;
    }

    if (isSongError) {
        return (
            <p className="error-text">
                Помилка: {songError.message}
            </p>
        );
    }

    return (
        <div>
            <h2>
                {songId ? 'Редагувати' : 'Додати'} пісню
            </h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="songName">
                        Назва пісні:
                    </label>

                    <input
                        id="songName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="songSingerId">Виконавець:</label>
                    <select
                        id="songSingerId"
                        value={singerId}
                        onChange={(e) => setSingerId(e.target.value)}
                        required
                    >
                        <option value="">-- Оберіть виконавця --</option>
                        {singers?.map((singer) => (
                            <option key={singer.id} value={singer.id}>
                                {singer.singer}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="songGenreId">Жанр:</label>
                    <select
                        id="songGenreId"
                        value={genreId}
                        onChange={(e) => setGenreId(e.target.value)}
                        required
                    >
                        <option value="">-- Оберіть жанр --</option>
                        {genres?.map((genre) => (
                            <option key={genre.id} value={genre.id}>
                                {genre.genre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="songImage">
                        Фотографія пісні:
                    </label>

                    <input
                        id="songImage"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setImageFile(e.target.files?.[0] ?? null)
                        }
                    />

                    {imageFile && (
                        <p>Обрано файл: {imageFile.name}</p>
                    )}

                    {!imageFile && existingSong?.foto && (
                        <p>Поточна фотографія збережена</p>
                    )}
                </div>
                <div className="form-group">
                    <label htmlFor="songAudio">
                        Аудіофайл пісні:
                    </label>

                    <input
                        id="songAudio"
                        type="file"
                        accept="audio/*"
                        onChange={(e) =>
                            setAudioFile(e.target.files?.[0] ?? null)
                        }
                    />

                    {audioFile && (
                        <p>Обрано файл: {audioFile.name}</p>
                    )}

                    {!audioFile && existingSong?.audioPath && (
                        <p>Поточний аудіофайл збережено</p>
                    )}
                </div>

                <div className="action-buttons">
                    <button
                        type="submit"
                        disabled={saveSongMutation.isPending || isUploading}
                    >
                        {isUploading || saveSongMutation.isPending
                            ? 'Збереження...'
                            : 'Зберегти'}
                    </button>

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => onNavigate({ name: 'songs' })}
                    >
                        Скасувати
                    </button>
                </div>
            </form>
        </div>
    );
};

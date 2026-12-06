
import React, { useState, useEffect } from 'react';
import { useSinger, useSaveSinger } from '../../hooks/useSingers';
import { singersApi } from '../../api/singersApi';
import type { ViewState } from '../../types/models';

interface SingerFormProps {
  singerId?: number;
  onNavigate: (view: ViewState) => void;
}

export const SingerForm: React.FC<SingerFormProps> = ({
  singerId,
  onNavigate,
}) => {
  const {
    data: existingSinger,
    isLoading: isSingerLoading,
    isError: isSingerError,
    error: singerError,
  } = useSinger(singerId);

  const saveSingerMutation = useSaveSinger();

  const [name, setName] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (existingSinger) {
      setName(existingSinger.singer);
    }
  }, [existingSinger]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setIsUploading(true);

    try {
      let imagePath = existingSinger?.image ?? '';

      if (imageFile) {
        imagePath = await singersApi.uploadImage(imageFile);
      }

      saveSingerMutation.mutate(
        {
          id: singerId ?? 0,
          singer: name,
          image: imagePath,
        },
        {
          onSuccess: () => onNavigate({ name: 'singers' }),
          onError: () => alert('Помилка при збереженні виконавця'),
        }
      );
    } catch {
      alert('Помилка при завантаженні фотографії');
    } finally {
      setIsUploading(false);
    }
  };

  if (singerId && isSingerLoading) {
    return <p>Завантаження...</p>;
  }

  if (isSingerError) {
    return (
      <p className="error-text">
        Помилка: {singerError.message}
      </p>
    );
  }

  return (
    <div>
      <h2>
        {singerId ? 'Редагувати' : 'Додати'} виконавця
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="singerName">
            Ім'я виконавця:
          </label>

          <input
            id="singerName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="singerImage">
            Фотографія виконавця:
          </label>

          <input
            id="singerImage"
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImageFile(e.target.files?.[0] ?? null)
            }
          />

          {imageFile && (
            <p>Обрано файл: {imageFile.name}</p>
          )}

          {!imageFile && existingSinger?.image && (
            <p>Поточна фотографія збережена</p>
          )}
        </div>

        <div className="action-buttons">
          <button
            type="submit"
            disabled={saveSingerMutation.isPending || isUploading}
          >
            {isUploading || saveSingerMutation.isPending
              ? 'Збереження...'
              : 'Зберегти'}
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate({ name: 'singers' })}
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
};

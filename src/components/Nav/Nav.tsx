
import type { ViewState } from '../../types/models';
import './Nav.css';

interface NavProps {
  onNavigate: (view: ViewState) => void;
  currentView: ViewState;
}

function Nav({ onNavigate, currentView }: NavProps) {
  const isActive = (name: string) => {
    if (name === 'genres') {
      return currentView.name === 'genres' ||
             currentView.name === 'genre-form';
    }

    if (name === 'singers') {
      return currentView.name === 'singers' ||
             currentView.name === 'singer-form';
    }

    if (name === 'songs') {
      return currentView.name === 'songs' ||
             currentView.name === 'song-form';
    }

    if (name === 'users') {
      return currentView.name === 'users' ||
             currentView.name === 'user-form';
    }

    return false;
  };

  return (
    <nav>
      <button
        className={isActive('genres') ? 'active' : ''}
        onClick={() => onNavigate({ name: 'genres' })}
      >
        Жанри
      </button>

      <button
        className={isActive('singers') ? 'active' : ''}
        onClick={() => onNavigate({ name: 'singers' })}
      >
        Виконавці
      </button>

      <button
        className={isActive('songs') ? 'active' : ''}
        onClick={() => onNavigate({ name: 'songs' })}
      >
        Пісні
      </button>

      <button
        className={isActive('users') ? 'active' : ''}
        onClick={() => onNavigate({ name: 'users' })}
      >
        Користувачі
      </button>
    </nav>
  );
}

export default Nav;

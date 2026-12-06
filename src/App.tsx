import { useState } from 'react';
import { Layout } from './components/Nav/Layout';

import { GenresList } from './pages/genres/GenresList';
import { GenreForm } from './pages/genres/GenreForm';

import { SingersList } from './pages/singers/SingerList';
import { SingerForm } from './pages/singers/SingerForm';

import { SongsList } from './pages/songs/SongList';
import { SongForm } from './pages/songs/SongForm';

import { UsersList } from './pages/users/UserList';

import type { ViewState } from './types/models';

function App() {
  const [view, setView] = useState<ViewState>({
    name: 'genres',
  });

  return (
    <Layout onNavigate={setView}>
      {view.name === 'genres' && (
        <GenresList onNavigate={setView} />
      )}

      {view.name === 'genre-form' && (
        <GenreForm genreId={view.id} onNavigate={setView} />
      )}

      {view.name === 'singers' && (<SingersList onNavigate={setView} />
      )}

      {view.name === 'singer-form' && (
        <SingerForm singerId={view.id} onNavigate={setView} />
      )}

      {view.name === 'songs' && <SongsList onNavigate={setView} />}
      {view.name === 'song-form' && (
        <SongForm songId={view.id} onNavigate={setView} />
      )}
      {view.name === 'users' && <UsersList onNavigate={setView} />}
    </Layout>
  );
}

export default App;
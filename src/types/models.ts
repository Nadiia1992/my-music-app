export interface GenreDto {
  id: number;
  genre: string;
}

export interface SingerDto {
  id: number;
  singer: string;
  image: string;
}

export interface SongDto {
  id: number;
  nameOfSong: string;
  foto: string;
  audioPath: string;
  isAccepted: boolean;
  userId: number | null;
  user?: string;
  singersId: number | null;
  singer?: string;
  genreId: number | null;
  genre?: string;
}


export interface UserDto {
    id: number;
    firstName: string;
    lastName: string;
    login: string;
    email: string;
    password: string;
    salt: string | null;
    isAccept: boolean;
}


export type ViewState =
  | { name: 'genres' }
  | { name: 'genre-form'; id?: number }
  | { name: 'singers' }
  | { name: 'singer-form'; id?: number }
  | { name: 'songs' }
  | { name: 'song-form'; id?: number }
  | { name: 'users' }
  | { name: 'user-form'; id?: number };
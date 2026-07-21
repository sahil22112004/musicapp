export interface Track {
  id: string;
  title: string;
  duration: number; // in milliseconds
  streamUrl?: string;
  artworkUrl?: string;
  localAudio: string;
  localArt: string;
  artist?: string;
  album?: string;
  genre?: string;
}

export type RepeatMode = 'off' | 'all' | 'one';
export type FilterGenre = 'all' | 'synthwave' | 'retrowave' | 'cyberpunk' | 'chill' | 'favorites';

export interface AudioContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  favorites: string[];
  playTrack: (track: Track) => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (timeInSeconds: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeatMode: () => void;
  toggleFavorite: (trackId: string) => void;
  isFavorite: (trackId: string) => boolean;
  playlist: Track[];
  setPlaylist: (tracks: Track[]) => void;
}

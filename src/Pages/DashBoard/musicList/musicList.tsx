import React, { useMemo } from 'react';
import { useAudio } from '../../../context/AudioContext';
import { Track } from '../../../types/track';
import staticTracks from '../../../track.json';
import Avatar from '@mui/material/Avatar';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import './musicList.css';

interface MusicListProps {
  searchInput: string;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export const MusicList: React.FC<MusicListProps> = ({
  searchInput,
  activeFilter,
  setActiveFilter
}) => {
  const { currentTrack, isPlaying, playTrack, favorites, toggleFavorite } = useAudio();

  // Helper to format duration from ms or seconds
  const formatDuration = (ms: number) => {
    if (!ms) return '00:00';
    const totalSeconds = Math.floor(ms > 10000 ? ms / 1000 : ms);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Helper to split artist and track title
  const getArtistAndTitle = (fullTitle: string) => {
    if (fullTitle.includes('–')) {
      const parts = fullTitle.split('–');
      return { artist: parts[0].trim(), title: parts.slice(1).join('–').trim() };
    }
    if (fullTitle.includes('-')) {
      const parts = fullTitle.split('-');
      return { artist: parts[0].trim(), title: parts.slice(1).join('-').trim() };
    }
    return { artist: 'Unknown Artist', title: fullTitle };
  };

  const filteredTracks = useMemo(() => {
    return (staticTracks as Track[]).filter((song) => {
      // Search filter
      const matchesSearch =
        song.title.toLowerCase().includes(searchInput.toLowerCase()) ||
        song.id.toLowerCase().includes(searchInput.toLowerCase());

      if (!matchesSearch) return false;

      // Category filter
      if (activeFilter === 'favorites') {
        return favorites.includes(song.id);
      }
      if (activeFilter === 'synthwave') {
        return song.title.toLowerCase().includes('retro') || song.title.toLowerCase().includes('synth') || song.title.toLowerCase().includes('wave') || song.title.toLowerCase().includes('night');
      }
      if (activeFilter === 'retrowave') {
        return song.title.toLowerCase().includes('80s') || song.title.toLowerCase().includes('dance') || song.title.toLowerCase().includes('arcade');
      }
      if (activeFilter === 'cyberpunk') {
        return song.title.toLowerCase().includes('cyber') || song.title.toLowerCase().includes('neon') || song.title.toLowerCase().includes('matrix') || song.title.toLowerCase().includes('drive');
      }

      return true;
    });
  }, [searchInput, activeFilter, favorites]);

  return (
    <div className="music-list-container">
      <div className="list-header">
        <div className="list-title">
          <MusicNoteIcon className="list-title-icon" />
          <h3>Playlist Library</h3>
          <span className="track-badge">{filteredTracks.length} Tracks</span>
        </div>
      </div>

      <div className="tracks-scroll-area">
        {filteredTracks.length > 0 ? (
          filteredTracks.map((song, index) => {
            const isSelected = currentTrack?.id === song.id;
            const isCurrentlyPlaying = isSelected && isPlaying;
            const { artist, title } = getArtistAndTitle(song.title);
            const isFav = favorites.includes(song.id);

            return (
              <div
                key={song.id}
                className={`track-card ${isSelected ? 'selected' : ''} ${isCurrentlyPlaying ? 'playing' : ''}`}
                onClick={() => playTrack(song)}
              >
                <div className="track-index">
                  {isCurrentlyPlaying ? (
                    <GraphicEqIcon className="playing-eq-icon spinning-pulse" />
                  ) : (
                    <span>{(index + 1).toString().padStart(2, '0')}</span>
                  )}
                </div>

                <div className="track-art-wrapper">
                  <Avatar
                    alt={song.title}
                    src={song.localArt}
                    variant="rounded"
                    className="track-avatar"
                  />
                  <div className="art-overlay">
                    {isCurrentlyPlaying ? (
                      <PauseIcon className="overlay-icon" />
                    ) : (
                      <PlayArrowIcon className="overlay-icon" />
                    )}
                  </div>
                </div>

                <div className="track-info">
                  <h4 className="song-title">{title}</h4>
                  <span className="artist-name">{artist}</span>
                </div>

                <div className="track-meta">
                  <span className="track-duration">{formatDuration(song.duration)}</span>
                  <button
                    className={`fav-btn ${isFav ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(song.id);
                    }}
                    title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFav ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-music-state">
            <MusicNoteIcon className="empty-icon" />
            <h4>No tracks found</h4>
            <p>Try searching for another song or clearing your filter.</p>
            {activeFilter !== 'all' || searchInput ? (
              <button
                className="reset-filter-btn"
                onClick={() => {
                  setActiveFilter('all');
                }}
              >
                Reset Filters
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicList;
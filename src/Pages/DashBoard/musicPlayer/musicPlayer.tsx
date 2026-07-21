import React from 'react';
import { useAudio } from '../../../context/AudioContext';
import { AudioVisualizer } from '../../../components/AudioVisualizer';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import ShuffleIcon from '@mui/icons-material/Shuffle';
import RepeatIcon from '@mui/icons-material/Repeat';
import RepeatOneIcon from '@mui/icons-material/RepeatOne';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeDownIcon from '@mui/icons-material/VolumeDown';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import Slider from '@mui/material/Slider';
import Tooltip from '@mui/material/Tooltip';
import './musicPlayer.css';

export const MusicPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    togglePlayPause,
    nextTrack,
    prevTrack,
    seekTo,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeatMode,
    toggleFavorite,
    isFavorite,
  } = useAudio();

  if (!currentTrack) {
    return (
      <div className="player-empty-state">
        <div className="empty-vinyl-disc">
          <MusicNoteIcon className="empty-music-icon" />
        </div>
        <h3>Select a Track to Begin Playback</h3>
        <p>Choose any track from the playlist library on the left to start listening.</p>
      </div>
    );
  }

  // Format time in seconds to MM:SS
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Helper to split artist and title
  const getArtistAndTitle = (fullTitle: string) => {
    if (fullTitle.includes('–')) {
      const parts = fullTitle.split('–');
      return { artist: parts[0].trim(), title: parts.slice(1).join('–').trim() };
    }
    if (fullTitle.includes('-')) {
      const parts = fullTitle.split('-');
      return { artist: parts[0].trim(), title: parts.slice(1).join('-').trim() };
    }
    return { artist: 'Synthwave Artist', title: fullTitle };
  };

  const { artist, title } = getArtistAndTitle(currentTrack.title);
  const isFav = isFavorite(currentTrack.id);

  return (
    <div className="player-main-card">
      {/* Background artwork blur glow */}
      <div
        className="player-bg-glow"
        style={{ backgroundImage: `url("${currentTrack.localArt}")` }}
      />

      <div className="player-content">
        {/* Top Header / Track Details */}
        <div className="player-top">
          <span className="now-playing-badge">NOW PLAYING</span>
          <button
            className={`fav-btn-hero ${isFav ? 'active' : ''}`}
            onClick={() => toggleFavorite(currentTrack.id)}
            title={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </button>
        </div>

        {/* Vinyl & Artwork Display */}
        <div className="hero-artwork-section">
          <div className={`vinyl-wrapper ${isPlaying ? 'spinning' : ''}`}>
            <div className="vinyl-disc">
              <div className="vinyl-grooves" />
              <div
                className="vinyl-center-art"
                style={{ backgroundImage: `url("${currentTrack.localArt}")` }}
              />
            </div>
          </div>
          <div
            className="artwork-frame"
            style={{ backgroundImage: `url("${currentTrack.localArt}")` }}
          />
        </div>

        {/* Song Info */}
        <div className="song-details-section">
          <h2 className="current-song-title">{title}</h2>
          <p className="current-artist-name">{artist}</p>
        </div>

        {/* Audio Visualizer Spectrum */}
        <div className="visualizer-wrapper">
          <AudioVisualizer isPlaying={isPlaying} barCount={40} />
        </div>

        {/* Seekbar & Time */}
        <div className="seekbar-section">
          <span className="time-display">{formatTime(currentTime)}</span>
          <Slider
            value={currentTime}
            max={duration || 100}
            onChange={(_, value) => seekTo(value as number)}
            className="custom-seekbar"
            size="medium"
          />
          <span className="time-display">{formatTime(duration)}</span>
        </div>

        {/* Playback Controls Bar */}
        <div className="controls-bar">
          <Tooltip title={isShuffle ? 'Shuffle On' : 'Shuffle Off'}>
            <button
              className={`control-btn secondary-btn ${isShuffle ? 'active' : ''}`}
              onClick={toggleShuffle}
            >
              <ShuffleIcon />
              {isShuffle && <span className="active-dot" />}
            </button>
          </Tooltip>

          <Tooltip title="Previous Track">
            <button className="control-btn prev-next-btn" onClick={prevTrack}>
              <SkipPreviousIcon fontSize="large" />
            </button>
          </Tooltip>

          <button
            className={`play-pause-hero-btn ${isPlaying ? 'playing' : ''}`}
            onClick={togglePlayPause}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <PauseIcon className="play-icon-large" />
            ) : (
              <PlayArrowIcon className="play-icon-large" />
            )}
          </button>

          <Tooltip title="Next Track">
            <button className="control-btn prev-next-btn" onClick={nextTrack}>
              <SkipNextIcon fontSize="large" />
            </button>
          </Tooltip>

          <Tooltip
            title={
              repeatMode === 'off'
                ? 'Repeat Off'
                : repeatMode === 'all'
                ? 'Repeat Playlist'
                : 'Repeat Current Track'
            }
          >
            <button
              className={`control-btn secondary-btn ${repeatMode !== 'off' ? 'active' : ''}`}
              onClick={cycleRepeatMode}
            >
              {repeatMode === 'one' ? <RepeatOneIcon /> : <RepeatIcon />}
              {repeatMode !== 'off' && <span className="active-dot" />}
            </button>
          </Tooltip>
        </div>

        {/* Bottom Utility / Volume Bar */}
        <div className="bottom-utility-bar">
          <div className="volume-control-wrapper">
            <button className="volume-btn" onClick={toggleMute} title={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted || volume === 0 ? (
                <VolumeOffIcon />
              ) : volume < 0.5 ? (
                <VolumeDownIcon />
              ) : (
                <VolumeUpIcon />
              )}
            </button>
            <Slider
              value={isMuted ? 0 : volume}
              min={0}
              max={1}
              step={0.01}
              onChange={(_, val) => setVolume(val as number)}
              className="volume-slider"
              size="small"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
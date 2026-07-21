import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { handleLogout } from '../redux/slices/authSlice';
import { Link as RouterLink, useNavigate } from 'react-router';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';

interface HeaderProps {
  searchInput: string;
  setSearchInput: (val: string) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchInput,
  setSearchInput,
  activeFilter,
  setActiveFilter,
  favoritesCount,
}) => {
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleUserLogout = () => {
    dispatch(handleLogout());
    navigate('/');
  };

  const filterOptions = [
    { id: 'all', label: 'All Tracks', icon: <MusicNoteIcon fontSize="small" /> },
    { id: 'favorites', label: `Favorites (${favoritesCount})`, icon: <FavoriteIcon fontSize="small" color="error" /> },
    { id: 'synthwave', label: 'Synthwave' },
    { id: 'retrowave', label: 'Retrowave' },
    { id: 'cyberpunk', label: 'Cyberpunk' },
  ];

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo-container" onClick={() => navigate('/Dashboard')}>
          <div className="logo-icon-wrapper">
            <GraphicEqIcon className="logo-icon spinning-pulse" />
          </div>
          <div className="logo-text">
            <span className="logo-title">BEAT<span className="logo-highlight">PULSE</span></span>
            <span className="logo-subtitle">AUDIO HUB</span>
          </div>
        </div>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <SearchIcon className="search-bar-icon" />
          <input
            type="text"
            placeholder="Search tracks, artists, genres..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          {searchInput && (
            <button className="search-clear-btn" onClick={() => setSearchInput('')}>
              ×
            </button>
          )}
        </div>

        <div className="filter-chips">
          {filterOptions.map((opt) => (
            <Chip
              key={opt.id}
              label={opt.label}
              icon={opt.icon}
              onClick={() => setActiveFilter(opt.id)}
              className={`filter-chip ${activeFilter === opt.id ? 'active' : ''}`}
              size="medium"
            />
          ))}
        </div>
      </div>

      <div className="header-right">
        {currentUser ? (
          <div className="user-profile">
            <Avatar
              alt={currentUser.userName || currentUser.email || 'User'}
              src={currentUser.photoUrl || ''}
              className="user-avatar"
            >
              {(currentUser.userName || currentUser.email || 'U')[0].toUpperCase()}
            </Avatar>
            <div className="user-info">
              <span className="user-name">{currentUser.userName || 'Music Listener'}</span>
              <span className="user-email">{currentUser.email}</span>
            </div>
            <Tooltip title="Logout">
              <IconButton onClick={handleUserLogout} className="action-btn logout-btn">
                <LogoutIcon />
              </IconButton>
            </Tooltip>
          </div>
        ) : (
          <div className="guest-profile">
            <Chip label="Guest Mode" size="small" className="guest-chip" />
            <RouterLink to="/" className="auth-btn login-link">
              <LoginIcon fontSize="small" style={{ marginRight: 4 }} />
              Login / Sign Up
            </RouterLink>
          </div>
        )}
      </div>
    </header>
  );
};

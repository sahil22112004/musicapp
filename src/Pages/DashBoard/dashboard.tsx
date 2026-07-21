import React, { useState, useEffect } from 'react';
import { Header } from '../../components/Header';
import MusicList from './musicList/musicList';
import MusicPlayer from './musicPlayer/musicPlayer';
import { useAudio } from '../../context/AudioContext';
import './dashboard.css';

export function Dashboard() {
  const [searchInput, setSearchInput] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { favorites, togglePlayPause, nextTrack, prevTrack } = useAudio();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === 'ArrowRight' && e.altKey) {
        e.preventDefault();
        nextTrack();
      } else if (e.code === 'ArrowLeft' && e.altKey) {
        e.preventDefault();
        prevTrack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlayPause, nextTrack, prevTrack]);

  return (
    <div className="dashboard-container">
      <Header
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        favoritesCount={favorites.length}
      />

      <main className="dashboard-content">
        <aside className="sidebar-section">
          <MusicList
            searchInput={searchInput}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />
        </aside>

        <section className="player-section">
          <MusicPlayer />
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
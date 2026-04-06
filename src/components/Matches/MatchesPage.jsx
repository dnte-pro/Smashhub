import React, { useState } from 'react';
import Topbar from '../Layout/Topbar';
import LiveMatch from './LiveMatch';
import MatchCard from './MatchCard';
import FilterChip from '../Common/FilterChip';
import { useApp } from '../../contexts/AppContext';

const MatchesPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const { showToast } = useApp();

  const filters = ['All', '🔴 Live', '📅 Today', '🏆 Tournaments', 'Singles', 'Doubles'];

  const upcomingMatches = [
    {
      id: 4,
      type: 'Doubles · Friendly',
      status: 'upcoming',
      player1: { name: 'James O.', gradient: 'g2', initial: 'JO' },
      player2: { name: 'Faith W.', gradient: 'g4', initial: 'FW' },
      location: 'Karen Sports Centre',
      time: 'Today 3:00 PM'
    },
    {
      id: 5,
      type: 'Singles · Tournament QF',
      status: 'tomorrow',
      player1: { name: 'Lydia N.', gradient: 'g5', initial: 'LN' },
      player2: { name: 'Brian M.', gradient: 'g6', initial: 'BM' },
      location: 'Lavington Arena',
      time: 'Tomorrow 10:00 AM'
    }
  ];

  return (
    <div className="page">
      <Topbar title="Matches & Tournaments" />
      <div className="page-content">
        <div className="filter-bar">
          {filters.map(filter => (
            <FilterChip
              key={filter}
              label={filter}
              isActive={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>
        <LiveMatch />
        <div className="section-head">
          <div className="section-title">Upcoming Matches</div>
        </div>
        <div className="match-list">
          {upcomingMatches.map(match => (
            <div key={match.id} className="match-card">
              <div className="match-top">
                <div className="match-type">{match.type}</div>
                <div style={{ fontSize: '10px', color: 'var(--lime)' }}>{match.time}</div>
              </div>
              <div className="match-players">
                <div className="match-player">
                  <div className={`match-av ${match.player1.gradient}`}>{match.player1.initial}</div>
                  <div className="match-pname">{match.player1.name}</div>
                </div>
                <div className="vs-text">VS</div>
                <div className="match-player right">
                  <div className={`match-av ${match.player2.gradient}`}>{match.player2.initial}</div>
                  <div className="match-pname">{match.player2.name}</div>
                </div>
              </div>
              <div className="match-bottom">
                <div className="match-meta-item">🏟️ {match.location}</div>
                <div className="match-meta-item">📍 3.8 km away</div>
                <button className="connect-btn" onClick={() => showToast('👀 Watching match!')}>Watch</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MatchesPage;
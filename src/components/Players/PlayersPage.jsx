import React, { useState } from 'react';
import Topbar from '../Layout/Topbar';
import PlayerCard from './PlayerCard';
import FilterChip from '../Common/FilterChip';
import { players } from '../../data/mockData';

const PlayersPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['All Levels', '🟣 Pro', '🟡 Advanced', '🔵 Intermediate', '🟢 Beginner', '🟢 Online Now', 'Near Me'];

  return (
    <div className="page">
      <Topbar title="Find Players" />
      <div className="page-content">
        <div className="players-filters">
          {filters.map(filter => (
            <FilterChip
              key={filter}
              label={filter}
              isActive={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>
        <div className="section-head">
          <div className="section-title">Players (8,412)</div>
        </div>
        <div className="players-grid">
          {players.map(player => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayersPage;
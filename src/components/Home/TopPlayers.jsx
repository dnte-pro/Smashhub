import React from 'react';
import { players } from '../../data/mockData';

const TopPlayers = () => {
  return (
    <div>
      <div className="section-head">
        <div className="section-title">Top Players Near You</div>
        <div className="see-all">See all →</div>
      </div>
      <div className="players-list">
        {players.map(player => (
          <div key={player.id} className="player-row">
            <div className={`player-avatar ${player.gradient}`}>
              {player.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="player-info">
              <div className="player-name">{player.name}</div>
              <div className="player-level">Nairobi · Win rate: {player.winRate}%</div>
            </div>
            <span className={`skill-badge ${player.skillClass}`}>{player.level}</span>
            <button className="connect-btn">Challenge</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPlayers;
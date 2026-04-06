import React from 'react';
import { useApp } from '../../contexts/AppContext';

const PlayerCard = ({ player }) => {
  const { showToast } = useApp();

  return (
    <div className="player-card">
      <div className={`player-card-avatar ${player.gradient}`}>
        {player.name.split(' ').map(n => n[0]).join('')}
      </div>
      <div className="player-card-name">{player.name}</div>
      <div className="player-card-handle">{player.handle}</div>
      <span className={`skill-badge ${player.skillClass}`} style={{ display: 'inline-block', marginBottom: '12px' }}>
        {player.level}
      </span>
      <div className="player-card-stats">
        <div>
          <div className="pc-stat-val">{player.matches}</div>
          <div className="pc-stat-lbl">Matches</div>
        </div>
        <div>
          <div className="pc-stat-val">{player.winRate}%</div>
          <div className="pc-stat-lbl">Win Rate</div>
        </div>
      </div>
      <div className="winrate-bar">
        <div className="winrate-fill" style={{ width: `${player.winRate}%` }}></div>
      </div>
      <button className="connect-btn" style={{ width: '100%', padding: '8px', display: 'block' }} onClick={() => showToast(`🏸 Challenged ${player.name}!`)}>
        Challenge
      </button>
    </div>
  );
};

export default PlayerCard;
import React from 'react';

const MatchCard = ({ match }) => {
  const getStatusDisplay = () => {
    if (match.status === 'live') {
      return (
        <div className="match-status-live">
          <div className="live-dot"></div> LIVE
        </div>
      );
    } else if (match.status === 'upcoming') {
      return <div style={{ fontSize: '10px', color: 'var(--lime)' }}>In 2h 30m</div>;
    } else {
      return <div style={{ fontSize: '10px', color: 'var(--muted)' }}>Tomorrow</div>;
    }
  };

  return (
    <div className="match-card">
      <div className="match-top">
        <div className="match-type">{match.type}</div>
        {getStatusDisplay()}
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
        <div className="match-meta-item">⏱️ {match.time}</div>
      </div>
    </div>
  );
};

export default MatchCard;
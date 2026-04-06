import React from 'react';

const MatchHistory = () => {
  const matches = [
    { result: 'win', opponent: 'Alex Mutua', date: 'Mar 27, 2026', score: '21-18, 21-15' },
    { result: 'win', opponent: 'Brian Mwangi', date: 'Mar 24, 2026', score: '21-12, 18-21, 21-16' },
    { result: 'loss', opponent: 'Sarah Kamau', date: 'Mar 22, 2026', score: '15-21, 18-21' },
    { result: 'win', opponent: 'James Odhiambo', date: 'Mar 20, 2026', score: '21-9, 21-14' },
    { result: 'win', opponent: 'Faith Wanjiru', date: 'Mar 18, 2026', score: '21-7, 21-11' }
  ];

  return (
    <div className="profile-section-card">
      <div className="ps-title">Match History</div>
      {matches.map((match, index) => (
        <div key={index} className="match-history-item">
          <div className={`mh-result ${match.result === 'win' ? 'mh-win' : 'mh-loss'}`}>
            {match.result === 'win' ? 'W' : 'L'}
          </div>
          <div className="mh-info">
            <div className="mh-opp">vs {match.opponent}</div>
            <div className="mh-date">{match.date}</div>
          </div>
          <div className="mh-score">{match.score}</div>
        </div>
      ))}
    </div>
  );
};

export default MatchHistory;
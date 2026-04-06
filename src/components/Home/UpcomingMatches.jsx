import React from 'react';
import MatchCard from '../Matches/MatchCard';

const UpcomingMatches = () => {
  const matches = [
    {
      id: 1,
      type: 'Singles · Ranked',
      status: 'live',
      player1: { name: 'Alex M.', gradient: 'g1', initial: 'AM' },
      player2: { name: 'Sarah K.', gradient: 'g3', initial: 'SK' },
      location: 'Westlands Club',
      time: '3rd Set'
    },
    {
      id: 2,
      type: 'Doubles · Friendly',
      status: 'upcoming',
      player1: { name: 'James O.', gradient: 'g2', initial: 'JO' },
      player2: { name: 'Faith W.', gradient: 'g4', initial: 'FW' },
      location: 'Karen Sports',
      time: '3:00 PM'
    },
    {
      id: 3,
      type: 'Singles · Tournament',
      status: 'tomorrow',
      player1: { name: 'Lydia N.', gradient: 'g5', initial: 'LN' },
      player2: { name: 'Brian M.', gradient: 'g6', initial: 'BM' },
      location: 'Lavington Arena',
      time: '10:00 AM'
    }
  ];

  return (
    <div>
      <div className="section-head">
        <div className="section-title">Live & Upcoming Matches</div>
        <div className="see-all">See all →</div>
      </div>
      <div className="match-list">
        {matches.map(match => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
};

export default UpcomingMatches;
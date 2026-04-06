import React from 'react';
import CourtCard from '../Courts/CourtCard';
import { courts } from '../../data/mockData';

const NearbyCourts = () => {
  const nearbyCourts = courts.slice(0, 3);

  return (
    <>
      <div className="section-head">
        <div className="section-title">Nearby Courts</div>
        <div className="see-all">See all →</div>
      </div>
      <div className="courts-grid">
        {nearbyCourts.map(court => (
          <CourtCard key={court.id} court={court} />
        ))}
      </div>
    </>
  );
};

export default NearbyCourts;
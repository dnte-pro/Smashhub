import React from 'react';
import { useApp } from '../../contexts/AppContext';

const CourtCard = ({ court }) => {
  const { openBookingModal } = useApp();

  const getBadgeClass = (status) => {
    switch(status) {
      case 'open': return 'badge-open';
      case 'busy': return 'badge-busy';
      case 'full': return 'badge-full';
      default: return 'badge-open';
    }
  };

  const getBadgeText = (status) => {
    switch(status) {
      case 'open': return '● Open';
      case 'busy': return '◕ Busy';
      case 'full': return '✕ Full';
      default: return '● Open';
    }
  };

  return (
    <div className="court-card" onClick={() => openBookingModal(court.name)}>
      <div className={`court-img ${court.gradient}`}>
        <div className="court-img-bg">🏟️</div>
        <span className={`court-badge ${getBadgeClass(court.status)}`}>
          {getBadgeText(court.status)}
        </span>
      </div>
      <div className="court-body">
        <div className="court-name">{court.name}</div>
        <div className="court-loc">📍 {court.location}</div>
        <div className="court-meta">
          <div className="court-price">{court.price}</div>
          <div className="court-rating">
            <span className="court-stars">{court.stars}</span> {court.rating}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourtCard;
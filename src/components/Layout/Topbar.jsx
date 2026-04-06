import React from 'react';

const Topbar = ({ title, setCurrentPage }) => {
  return (
    <div className="topbar">
      <span className="topbar-title">{title}</span>
      <div className="topbar-right">
        <div className="search-box">🔍 Search courts, players...</div>
        <div className="notif-btn">
          🔔
          <div className="notif-dot"></div>
        </div>
        <div className="avatar-sm" onClick={() => setCurrentPage('profile')}>
          JK
        </div>
      </div>
    </div>
  );
};

export default Topbar;
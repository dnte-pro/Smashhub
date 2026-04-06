import React from 'react';

const StatsRow = () => {
  const stats = [
    { icon: '🏟️', value: '247', label: 'Courts Available', trend: '↑ 12 new this week', bg: '🏟️', lime: true },
    { icon: '👥', value: '8.4K', label: 'Active Players', trend: '↑ 340 joined today', bg: '👥', lime: false },
    { icon: '🏸', value: '1.2K', label: 'Matches Today', trend: '↑ 18% vs yesterday', bg: '🏸', lime: false },
    { icon: '⭐', value: '4.8', label: 'Avg Platform Rating', trend: 'Based on 3,200 reviews', bg: '⭐', lime: true }
  ];

  return (
    <div className="stats-row">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon">{stat.icon}</div>
          <div className={`stat-value ${stat.lime ? 'lime' : ''}`}>{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
          <div className="stat-trend">{stat.trend}</div>
          <div className="stat-bg">{stat.bg}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsRow;
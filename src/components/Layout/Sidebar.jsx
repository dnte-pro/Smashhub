import React from 'react';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'courts', icon: '🏟️', label: 'Courts' },
    { id: 'players', icon: '👥', label: 'Players' },
    { id: 'matches', icon: '🏸', label: 'Matches' },
    { id: 'marketplace', icon: '🛒', label: 'Marketplace' },
    { id: 'chat', icon: '💬', label: 'Chat' }
  ];

  return (
    <nav className="sidebar">
      <div className="logo-mark">S</div>
      {navItems.map(item => (
        <div
          key={item.id}
          className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
          onClick={() => setCurrentPage(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </div>
      ))}
      <div className="sidebar-bottom">
        <div
          className={`nav-item ${currentPage === 'profile' ? 'active' : ''}`}
          onClick={() => setCurrentPage('profile')}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
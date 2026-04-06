import React from 'react';

const HeroBanner = () => {
  return (
    <div className="hero-banner">
      <div className="hero-tag">⚡ All-In-One Badminton Platform</div>
      <div className="hero-h1">PLAY. <span>CONNECT.</span><br />DOMINATE.</div>
      <div className="hero-sub">Discover courts near you, find your perfect match, and build your badminton journey — all in one place.</div>
      <div className="hero-actions">
        <button className="btn-primary">🏟️ Find Courts</button>
        <button className="btn-ghost">Find Opponent</button>
      </div>
    </div>
  );
};

export default HeroBanner;
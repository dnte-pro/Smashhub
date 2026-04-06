import React from 'react';
import { useApp } from '../../contexts/AppContext';

const ProfileHero = () => {
  const { showToast } = useApp();

  return (
    <div className="profile-hero">
      <div className="profile-big-av">JK</div>
      <div className="profile-info">
        <div className="profile-name">John Kariuki</div>
        <div className="profile-handle">@johnkshuttle · Nairobi, Kenya</div>
        <div className="profile-tags">
          <span className="profile-tag">🏸 Advanced</span>
          <span className="profile-tag">📍 Westlands</span>
          <span className="profile-tag">Singles & Doubles</span>
          <span className="profile-tag">🕐 Mornings & Weekends</span>
        </div>
        <div className="profile-stats-row">
          <div className="pstat"><div className="pstat-val">143</div><div className="pstat-lbl">Matches</div></div>
          <div className="pstat"><div className="pstat-val">64%</div><div className="pstat-lbl">Win Rate</div></div>
          <div className="pstat"><div className="pstat-val">1,682</div><div className="pstat-lbl">ELO Rating</div></div>
          <div className="pstat"><div className="pstat-val">18</div><div className="pstat-lbl">Win Streak</div></div>
        </div>
      </div>
      <div className="profile-actions">
        <button className="btn-primary" onClick={() => showToast('🏸 Challenge sent!')}>Challenge Me</button>
        <button className="btn-ghost">Message</button>
      </div>
    </div>
  );
};

export default ProfileHero;
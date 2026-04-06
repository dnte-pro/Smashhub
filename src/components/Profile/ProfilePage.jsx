import React from 'react';
import Topbar from '../Layout/Topbar';
import ProfileHero from './ProfileHero';
import MatchHistory from './MatchHistory';
import SkillRatings from './SkillRatings';

const ProfilePage = () => {
  return (
    <div className="page">
      <Topbar title="My Profile" />
      <div className="page-content">
        <ProfileHero />
        <div className="profile-grid">
          <MatchHistory />
          <SkillRatings />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
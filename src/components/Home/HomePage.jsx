import React from 'react';
import Topbar from '../Layout/Topbar';
import HeroBanner from './HeroBanner';
import StatsRow from './StatsRow';
import NearbyCourts from './NearbyCourts';
import TopPlayers from './TopPlayers';
import UpcomingMatches from './UpcomingMatches';

const HomePage = () => {
  return (
    <div className="page">
      <Topbar title="ShuttleUp" />
      <div className="page-content">
        <HeroBanner />
        <StatsRow />
        <NearbyCourts />
        <div className="two-col">
          <TopPlayers />
          <UpcomingMatches />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
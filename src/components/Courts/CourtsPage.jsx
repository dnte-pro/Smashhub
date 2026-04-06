import React, { useState } from 'react';
import Topbar from '../Layout/Topbar';
import CourtCard from './CourtCard';
import MapPlaceholder from './MapPlaceholder';
import FilterChip from '../Common/FilterChip';
import { courts } from '../../data/mockData';

const CourtsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['All Courts', '🟢 Available Now', 'Indoor', 'Outdoor', 'Under KES 400', '⭐ Top Rated', 'Within 2km'];

  return (
    <div className="page">
      <Topbar title="Court Discovery" />
      <div className="page-content">
        <div className="filter-bar">
          {filters.map(filter => (
            <FilterChip
              key={filter}
              label={filter}
              isActive={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>
        <MapPlaceholder />
        <div className="section-head">
          <div className="section-title">All Courts (47)</div>
        </div>
        <div className="courts-full-grid">
          {courts.map(court => (
            <CourtCard key={court.id} court={court} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourtsPage;
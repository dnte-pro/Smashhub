import React from 'react';

const FilterChip = ({ label, isActive, onClick }) => {
  return (
    <div className={`filter-chip ${isActive ? 'active' : ''}`} onClick={onClick}>
      {label}
    </div>
  );
};

export default FilterChip;
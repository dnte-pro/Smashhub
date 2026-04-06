import React from 'react';

const MapPlaceholder = () => {
  return (
    <div className="map-placeholder">
      <div className="map-grid"></div>
      <div className="map-pin" style={{ left: '30%', top: '40%' }}></div>
      <div className="map-pin" style={{ left: '55%', top: '55%' }}></div>
      <div className="map-pin orange" style={{ left: '70%', top: '30%' }}></div>
      <div className="map-pin" style={{ left: '20%', top: '65%' }}></div>
      <div className="map-pin orange" style={{ left: '80%', top: '60%' }}></div>
      <div className="map-label">📍 Nairobi, Kenya</div>
      <div className="map-sublabel">Showing 47 courts in your area</div>
    </div>
  );
};

export default MapPlaceholder;
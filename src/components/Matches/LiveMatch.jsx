import React from 'react';

const LiveMatch = () => {
  return (
    <div style={{ background: 'linear-gradient(135deg,#1a0606,#2d0a0a)', border: '1px solid rgba(255,77,79,0.25)', borderRadius: 'var(--radius)', padding: '24px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <div className="live-dot"></div>
        <span style={{ fontSize: '12px', color: '#ff4d4f', fontWeight: '700', letterSpacing: '1px' }}>LIVE MATCH</span>
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--muted)' }}>Singles · Ranked · Set 3</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '16px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '14px', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '900', color: '#0a0c0f' }} className="g1">AM</div>
          <div style={{ fontWeight: '700', color: 'var(--white)', fontSize: '14px' }}>Alex Mutua</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Pro · ELO 1847</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '48px', color: 'var(--white)', lineHeight: '1' }}>21 <span style={{ color: '#ff4d4f', fontSize: '28px' }}>:</span> 18</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '4px' }}>Current Set Score</div>
          <div style={{ fontSize: '11px', color: 'var(--lime)', marginTop: '6px' }}>🏟️ Westlands Club · Court 2</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '14px', margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '900', color: '#0a0c0f' }} className="g3">SK</div>
          <div style={{ fontWeight: '700', color: 'var(--white)', fontSize: '14px' }}>Sarah Kamau</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Advanced · ELO 1721</div>
        </div>
      </div>
    </div>
  );
};

export default LiveMatch;
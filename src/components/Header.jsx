import React from 'react';
import { Heart, Scale } from 'lucide-react';

const Header = ({ comparisonCount, onOpenComparison }) => {
  return (
    <header className="header glass">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Heart color="#00f0ff" fill="rgba(0, 240, 255, 0.2)" size={32} />
          <div>
            <h1 style={{fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, margin: 0}}>
              MediGlobe
            </h1>
            <span className="premium-text" style={{fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.25em'}}>
              Elite Care Network
            </span>
          </div>
        </div>
        
        <nav className="nav-links flex gap-8">
          <a href="#">Hospitals</a>
          <a href="#">Treatments</a>
          <a href="#">Consultation</a>
        </nav>

        <div className="flex items-center gap-6">
          <button 
            className="action-btn"
            onClick={onOpenComparison}
            style={{position: 'relative', width: 'auto', padding: '0 1.2rem', gap: '0.5rem', borderRadius: '100px'}}
          >
            <Scale size={18} color="#00f0ff" />
            <span style={{fontSize: '0.9rem', fontWeight: 600}}>Compare</span>
            {comparisonCount > 0 && (
              <span style={{
                position: 'absolute', top: '-5px', right: '-5px',
                background: '#00f0ff', color: '#000',
                width: '22px', height: '22px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 'bold', border: '2px solid #0c0c10'
              }}>
                {comparisonCount}
              </span>
            )}
          </button>
          <button className="btn-primary">Portal Login</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

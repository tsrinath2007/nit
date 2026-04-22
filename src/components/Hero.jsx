import React from 'react';
import { Search, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ onSearch }) => {
  return (
    <section className="hero-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0, 240, 255, 0.1)', border: '1px solid rgba(0, 240, 255, 0.2)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '2rem'}}>
            <Sparkles size={14} color="#00f0ff" />
            <span style={{fontSize: '0.75rem', fontWeight: 700, color: '#00f0ff', letterSpacing: '0.1em'}}>THE #1 GLOBAL HEALTHCARE NETWORK</span>
          </div>

          <h1 className="hero-title">
            Elite Care. <br/>
            <span className="premium-text">Transparent Pricing.</span>
          </h1>
          <p className="hero-subtitle">
            Discover top-tier hospitals worldwide. Compare advanced procedures, verify accreditations, and plan your medical journey with absolute clarity.
          </p>

          <div className="search-box glass">
            <div className="search-input-wrapper">
              <Search size={22} color="#94a3b8" />
              <input 
                type="text" 
                placeholder="Search procedures (e.g. MRI, Cardiology)"
                onChange={(e) => onSearch('query', e.target.value)}
              />
            </div>
            
            <div className="search-divider" />
            
            <div className="search-input-wrapper">
              <MapPin size={22} color="#94a3b8" />
              <input 
                type="text" 
                placeholder="Global Location (e.g. Germany)"
                onChange={(e) => onSearch('location', e.target.value)}
              />
            </div>

            <button className="btn-accent" style={{padding: '1rem 2rem', marginLeft: '0.5rem'}}>
              Search
            </button>
          </div>
        </motion.div>

        {/* Decorative Grid Background (subtle) */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: -1, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to bottom, transparent, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
        }} />
      </div>
    </section>
  );
};

export default Hero;

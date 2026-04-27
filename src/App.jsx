import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FilterSidebar from './components/FilterSidebar';
import HospitalCard from './components/HospitalCard';
import ComparisonModal from './components/ComparisonModal';
import { hospitals, procedures } from './data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope, AlertCircle, ArrowRight, Heart } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

function App() {
  const [searchParams, setSearchParams] = useState({ query: '', location: '' });
  const [filters, setFilters] = useState({ minRating: 0, maxPrice: 100000 });
  const [selectedhospitals, setSelectedhospitals] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [currentProcedure, setCurrentProcedure] = useState('bypass');

  const handleSearch = (type, value) => {
    setSearchParams(prev => ({ ...prev, [type]: value.toLowerCase() }));
  };

  const handleFilterChange = (type, value) => {
    if (type === 'reset') {
      setFilters({ minRating: 0, maxPrice: 100000 });
      return;
    }
    setFilters(prev => ({ ...prev, [type]: value }));
  };

  const toggleCompare = (hospital) => {
    setSelectedhospitals(prev => {
      const exists = prev.find(h => h.id === hospital.id);
      if (exists) return prev.filter(h => h.id !== hospital.id);
      if (prev.length >= 3) return prev;
      return [...prev, hospital];
    });
  };

  const filteredhospitals = useMemo(() => {
    return hospitals.filter(h => {
      const matchesSearch = h.name.toLowerCase().includes(searchParams.query) || 
                          h.specialties.some(s => s.toLowerCase().includes(searchParams.query));
      const matchesLocation = h.location.toLowerCase().includes(searchParams.location);
      const matchesRating = h.rating >= filters.minRating;
      const matchesPrice = (h.prices[currentProcedure] || 0) <= filters.maxPrice;
      
      return matchesSearch && matchesLocation && matchesRating && matchesPrice;
    });
  }, [searchParams, filters, currentProcedure]);

  return (
    <>
      <Header 
        comparisonCount={selectedhospitals.length} 
        onOpenComparison={() => setIsCompareOpen(true)}
      />
      
      <main>
        <Hero onSearch={handleSearch} />

        <section className="container">
          <div className="flex items-center gap-4" style={{marginBottom: '1rem'}}>
            <Stethoscope size={20} color="#00f0ff" />
            <span style={{fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-muted)'}}>
              Select Procedure Pricing to View
            </span>
          </div>

          <div className="procedure-nav">
            {procedures.map(p => (
              <button
                key={p.id}
                onClick={() => setCurrentProcedure(p.id)}
                className={`procedure-btn ${currentProcedure === p.id ? 'active' : ''}`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="main-layout">
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />

            <div style={{flex: 1}}>
              <div className="flex items-center justify-between" style={{marginBottom: '2rem'}}>
                <div>
                  <h2 style={{fontSize: '2rem', fontWeight: 800, margin: '0 0 0.5rem 0'}}>
                    Found <span style={{color: 'var(--accent)'}}>{filteredhospitals.length}</span> Elite Providers
                  </h2>
                  <p style={{color: 'var(--text-muted)'}}>Showing estimates for {procedures.find(p => p.id === currentProcedure)?.name}</p>
                </div>
                <div className="flex items-center gap-4">
                  <select style={{
                    background: 'var(--bg-surface)', border: '1px solid var(--border)', 
                    color: 'var(--text-main)', padding: '0.8rem 1rem', borderRadius: '12px', outline: 'none'
                  }}>
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Top Rated</option>
                  </select>
                </div>
              </div>

              {filteredhospitals.length > 0 ? (
                <div className="hospital-grid">
                  <AnimatePresence mode="popLayout">
                    {filteredhospitals.map(h => (
                      <HospitalCard 
                        key={h.id} 
                        hospital={h} 
                        procedureId={currentProcedure}
                        onCompare={toggleCompare}
                        isComparing={selectedhospitals.some(selected => selected.id === h.id)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    padding: '5rem 2rem', textAlign: 'center', background: 'var(--bg-surface)', 
                    borderRadius: '2rem', border: '1px dashed var(--border-light)'
                  }}
                >
                  <AlertCircle size={48} color="var(--text-muted)" style={{margin: '0 auto 1.5rem auto'}} />
                  <h3 style={{fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem'}}>No Providers Found</h3>
                  <p style={{color: 'var(--text-muted)'}}>Adjust your filters to see more results.</p>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>

      <ComparisonModal 
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        selectedhospitals={selectedhospitals}
        procedureId={currentProcedure}
      />

      {/* Floating Compare Action */}
      <AnimatePresence>
        {selectedhospitals.length > 0 && !isCompareOpen && (
          <motion.div 
            initial={{ y: 100, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: 100, opacity: 0, x: '-50%' }}
            style={{
              position: 'fixed', bottom: '2rem', left: '50%', zIndex: 90,
              display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem 2rem',
              borderRadius: '100px', border: '1px solid var(--accent)'
            }}
            className="glass"
          >
            <div className="flex" style={{marginLeft: '0.5rem'}}>
              {selectedhospitals.map((h, index) => (
                <img key={h.id} src={h.image} style={{
                  width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--bg)', 
                  objectFit: 'cover', marginLeft: index > 0 ? '-15px' : '0'
                }} />
              ))}
            </div>
            
            <button 
              onClick={() => setIsCompareOpen(true)}
              style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00f0ff', fontWeight: 700}}
            >
              Compare ({selectedhospitals.length})
              <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <footer style={{borderTop: '1px solid var(--border)', padding: '4rem 0 2rem 0', marginTop: '6rem', textAlign: 'center'}}>
        <div className="flex items-center justify-center gap-2" style={{marginBottom: '1rem'}}>
          <Heart size={20} color="#00f0ff" />
          <span style={{fontWeight: 800}}>MediGlobe</span>
        </div>
        <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: '600px', margin: '0 auto'}}>
          Providing total transparency and the highest standards of care.
          Estimates provided are base ranges and exclude comprehensive travel unless specified.
        </p>
      </footer>
      <Analytics />
    </>
  );
}

export default App;

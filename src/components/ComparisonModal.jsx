import React from 'react';
import { X, Scale, Star, MapPin, DollarSign, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ComparisonModal = ({ isOpen, onClose, selectedhospitals, procedureId }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-overlay"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="modal-content glass"
          onClick={e => e.stopPropagation()}
        >
          <div style={{padding: '2rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div className="flex items-center gap-4">
              <div style={{background: 'rgba(0, 240, 255, 0.1)', padding: '0.8rem', borderRadius: '1rem'}}>
                <Scale color="#00f0ff" size={24} />
              </div>
              <div>
                <h2 style={{fontSize: '1.5rem', fontWeight: 800, margin: 0}}>Hospital Comparison</h2>
                <p style={{color: 'var(--accent)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700}}>Elite Analysis</p>
              </div>
            </div>
            <button onClick={onClose} className="action-btn">
              <X size={20} />
            </button>
          </div>

          <div style={{padding: '2rem', overflowX: 'auto'}}>
            <table style={{width: '100%', borderCollapse: 'separate', borderSpacing: '1rem 0'}}>
              <thead>
                <tr>
                  <th style={{padding: '1rem', width: '200px', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase'}}>Metrics</th>
                  {selectedhospitals.map(h => (
                    <th key={h.id} style={{padding: '1rem', minWidth: '300px', textAlign: 'left'}}>
                      <div className="flex items-center gap-4">
                        <img src={h.image} alt={h.name} style={{width: '64px', height: '64px', borderRadius: '1rem', objectFit: 'cover', border: '1px solid var(--border)'}} />
                        <div>
                          <h3 style={{fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.3rem 0'}}>{h.name}</h3>
                          <div className="flex items-center gap-1" style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>
                            <MapPin size={12} />
                            {h.country}
                          </div>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody style={{fontSize: '0.95rem'}}>
                <tr>
                  <td style={{padding: '2rem 1rem', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)'}}>Quality Rating</td>
                  {selectedhospitals.map(h => (
                    <td key={h.id} style={{padding: '2rem 1rem', borderBottom: '1px solid var(--border)'}}>
                      <div className="flex items-center gap-2 mb-2">
                        <Star size={18} color="#ffd700" fill="#ffd700" />
                        <span style={{fontSize: '1.4rem', fontWeight: 800}}>{h.rating}</span>
                        <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>({h.reviews} rev)</span>
                      </div>
                      <div className="flex items-center gap-2" style={{fontSize: '0.75rem', color: '#2dd4bf', fontWeight: 700}}>
                        <CheckCircle2 size={14} /> JCI ACCREDITED
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{padding: '2rem 1rem', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)'}}>Procedure Cost</td>
                  {selectedhospitals.map(h => (
                    <td key={h.id} style={{padding: '2rem 1rem', borderBottom: '1px solid var(--border)'}}>
                      <div style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0, 240, 255, 0.05)', border: '1px solid rgba(0, 240, 255, 0.2)', padding: '0.5rem 1rem', borderRadius: '1rem'}}>
                        <DollarSign size={16} color="#00f0ff" />
                        <span style={{fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)'}}>
                          {h.prices[procedureId]?.toLocaleString() || 'N/A'}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{padding: '2rem 1rem', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)'}}>Availability</td>
                  {selectedhospitals.map(h => (
                    <td key={h.id} style={{padding: '2rem 1rem', borderBottom: '1px solid var(--border)'}}>
                      <span className="tag">
                        Wait: {Math.floor(Math.random() * 14) + 2} - {Math.floor(Math.random() * 21) + 14} Days
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={{padding: '2rem 1rem', color: 'var(--text-muted)'}}>Action</td>
                  {selectedhospitals.map(h => (
                    <td key={h.id} style={{padding: '2rem 1rem'}}>
                      <button className="btn-accent" style={{width: '100%', padding: '1rem', fontSize: '1rem'}}>
                        Book Consultation
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonModal;

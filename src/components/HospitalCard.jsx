import React from 'react';
import { Star, MapPin, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const HospitalCard = ({ hospital, procedureId, onCompare, isComparing }) => {
  const price = hospital.prices[procedureId] || "N/A";
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="hospital-card glass"
    >
      <div className="hospital-img-wrapper">
        <img 
          src={hospital.image} 
          alt={hospital.name} 
          className="hospital-img"
        />
        <div className="card-rating">
          <Star size={14} color="#ffd700" fill="#ffd700" />
          {hospital.rating}
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{hospital.name}</h3>
        
        <div className="card-location">
          <MapPin size={14} />
          {hospital.location}
        </div>

        <div className="card-tags">
          {hospital.specialties.slice(0, 3).map((spec, i) => (
            <span key={i} className="tag">{spec}</span>
          ))}
        </div>

        <div className="card-footer">
          <div>
            <div className="price-label">EST. COST</div>
            <div className="price-value">${typeof price === 'number' ? price.toLocaleString() : price}</div>
          </div>
          
          <button 
            className={`action-btn ${isComparing ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onCompare(hospital); }}
            title={isComparing ? "Remove from compare" : "Add to compare"}
          >
            {isComparing ? <Check size={20} /> : <Plus size={20} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default HospitalCard;

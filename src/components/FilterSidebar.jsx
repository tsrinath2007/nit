import React from 'react';
import { Filter, Star, DollarSign, Award } from 'lucide-react';

const FilterSidebar = ({ filters, onFilterChange }) => {
  return (
    <aside className="sidebar">
      <div className="flex items-center gap-2" style={{marginBottom: '2.5rem', color: '#00f0ff'}}>
        <Filter size={20} />
        <h2 style={{fontSize: '1.2rem', fontWeight: 700}}>Advanced Filters</h2>
      </div>

      <div className="filter-group">
        <div className="filter-title">
          <span>Minimum Quality</span>
          <Star size={14} />
        </div>
        {[4.8, 4.5, 4.0, 3.5].map(rating => (
          <label key={rating} className="filter-label">
            <input 
              type="radio" 
              name="rating" 
              className="custom-radio"
              checked={filters.minRating === rating}
              onChange={() => onFilterChange('minRating', rating)}
            />
            {rating}+ Stars Rating
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-title">
          <span>Max Procedure Cost</span>
          <DollarSign size={14} />
        </div>
        <input 
          type="range" 
          min="500" 
          max="100000" 
          step="500"
          value={filters.maxPrice}
          onChange={(e) => onFilterChange('maxPrice', parseInt(e.target.value))}
          className="range-slider"
          style={{marginBottom: '0.8rem'}}
        />
        <div className="flex justify-between" style={{fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 700}}>
          <span>$0</span>
          <span>${filters.maxPrice.toLocaleString()}</span>
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-title">
          <span>Accreditation</span>
          <Award size={14} />
        </div>
        {['JCI Accredited', 'ISO 9001', 'High End Facility'].map(acc => (
          <label key={acc} className="filter-label">
            <input type="checkbox" className="custom-radio" />
            {acc}
          </label>
        ))}
      </div>

      <button className="btn-primary" style={{width: '100%', marginTop: '1rem', background: 'var(--bg-glass)', border: '1px solid var(--border)'}} onClick={() => onFilterChange('reset', null)}>
        Reset Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;
